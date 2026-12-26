// Admin panel for Visual Vibe. All text is inserted with textContent (never innerHTML).
const app = document.getElementById('app');
const h = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
};
const api = async (path, opts = {}) => {
  const o = { credentials: 'same-origin', ...opts, headers: { 'X-Requested-With': 'vv-admin', ...(opts.body ? { 'Content-Type': 'application/json' } : {}), ...(opts.headers || {}) } };
  if (o.body && typeof o.body !== 'string') o.body = JSON.stringify(o.body);
  const r = await fetch(path, o);
  let j = {}; try { j = await r.json(); } catch (e) { /* not json */ }
  if (r.status === 401 && !path.endsWith('/login')) { showLogin(); throw new Error('Please log in.'); }
  if (!r.ok || j.ok === false) throw new Error(j.error || 'Something went wrong.');
  return j;
};
let toastEl, tm;
const toast = t => {
  if (!toastEl) { toastEl = h('div', { class: 'toast', role: 'status' }); document.body.append(toastEl); }
  toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => toastEl.classList.remove('on'), 2400);
};
const fmt = iso => new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

/* ---------- login ---------- */
function showLogin(msg) {
  const err = h('p', { class: 'err', hidden: !msg }, msg || '');
  const u = h('input', { name: 'username', autocomplete: 'username', required: true, placeholder: 'Enter username' });
  const p = h('input', { name: 'password', type: 'password', autocomplete: 'current-password', required: true });
  const btn = h('button', { class: 'btn pri', type: 'submit' }, 'Log in');
  const form = h('form', {
    onsubmit: async e => {
      e.preventDefault(); err.hidden = true; btn.disabled = true;
      try { await api('/api/admin/login', { method: 'POST', body: { username: u.value, password: p.value } }); load(); }
      catch (x) { err.textContent = x.message; err.hidden = false; btn.disabled = false; p.value = ''; p.focus(); }
    }
  },
    h('h1', {}, 'Visual Vibe ', h('i', {}, 'Admin')),
    h('p', { class: 'mono' }, 'Enquiries, feedback, our work, gallery and certificates'),
    h('label', {}, h('span', { class: 'mono' }, 'Username'), u),
    h('label', {}, h('span', { class: 'mono' }, 'Password'), p),
    err, btn);
  app.replaceChildren(h('div', { class: 'login' }, form));
  p.focus();
}

/* ---------- dashboard ---------- */
let state = null, tab = 'enquiries', sideOpen = false;
async function load() {
  try { state = await api('/api/admin/data'); render(); }
  catch (e) { if (!/log in/i.test(e.message)) toast(e.message); }
}
const stars = n => h('span', { class: 'stars', 'aria-label': n + ' out of 5' }, '★'.repeat(n), h('span', { class: 'off' }, '★'.repeat(5 - n)));

const TAB_META = {
  enquiries: 'Enquiries',
  feedback: 'Feedback',
  work: 'Our work',
  gallery: 'Gallery',
  certificates: 'Certificates',
  team: 'Team',
  clients: 'Brands'
};

function render() {
  const s = state.stats;
  const counts = {
    enquiries: s.newEnquiries || s.enquiries,
    feedback: s.feedback,
    work: s.work,
    gallery: s.gallery,
    certificates: s.certificates || 0,
    team: (state.team || []).length,
    clients: (state.clients || []).length
  };

  const closeMobile = () => { sideOpen = false; sidebar.classList.remove('open'); backdrop.classList.remove('open'); };
  const toggleMobile = () => { sideOpen = !sideOpen; sidebar.classList.toggle('open', sideOpen); backdrop.classList.toggle('open', sideOpen); };

  const mkNav = (id, label) => h('button', {
    class: 'side-link' + (tab === id ? ' on' : ''),
    type: 'button',
    onclick: () => { tab = id; sideOpen = false; render(); }
  }, h('span', {}, label), counts[id] ? h('span', { class: 'side-count' }, counts[id]) : null);

  const sidebar = h('aside', { class: 'sidebar' + (sideOpen ? ' open' : ''), 'aria-label': 'Admin navigation' },
    h('div', { class: 'side-top' },
      h('div', { class: 'side-brand' },
        h('span', { class: 'brand' }, 'Visual Vibe ', h('i', {}, 'Admin')),
        h('span', { class: 'mono' }, 'Control Panel')),
      h('nav', { class: 'side-nav' },
        mkNav('enquiries', 'Enquiries'),
        mkNav('feedback', 'Feedback'),
        mkNav('work', 'Our work'),
        mkNav('gallery', 'Gallery'),
        mkNav('certificates', 'Certificates'),
        mkNav('team', 'Team'),
        mkNav('clients', 'Brands'))),
    h('div', { class: 'side-foot' },
      h('a', { class: 'btn', href: '/', target: '_blank', rel: 'noopener' }, 'View site ↗'),
      h('button', { class: 'btn', type: 'button', onclick: async () => { try { await api('/api/admin/logout', { method: 'POST' }); } catch (e) { /* ignore */ } showLogin(); } }, 'Log out')));

  const backdrop = h('div', { class: 'side-backdrop' + (sideOpen ? ' open' : ''), onclick: closeMobile });

  const csvBtn = tab === 'enquiries' ? h('a', { class: 'btn', href: '/api/admin/enquiries.csv' }, 'Export CSV')
    : tab === 'feedback' ? h('a', { class: 'btn', href: '/api/admin/feedback.csv' }, 'Export CSV') : null;

  const top = h('header', { class: 'top' },
    h('button', { class: 'btn menu-btn', type: 'button', 'aria-label': 'Toggle menu', onclick: toggleMobile }, '☰'),
    h('h1', { class: 'page-title' }, TAB_META[tab] || 'Admin'),
    h('span', { class: 'sp' }),
    csvBtn);

  const stats = h('div', { class: 'stats' },
    h('div', { class: 'stat' }, h('span', { class: 'mono' }, 'New enquiries'), h('b', { class: 'hl' }, s.newEnquiries)),
    h('div', { class: 'stat' }, h('span', { class: 'mono' }, 'All enquiries'), h('b', {}, s.enquiries)),
    h('div', { class: 'stat' }, h('span', { class: 'mono' }, 'Feedback · avg rating'), h('b', {}, s.feedback ? `${s.feedback} · ${s.rating}★` : '0')),
    h('div', { class: 'stat' }, h('span', { class: 'mono' }, 'Gallery photos'), h('b', {}, s.gallery)),
    h('div', { class: 'stat' }, h('span', { class: 'mono' }, 'Our work projects'), h('b', {}, s.work)),
    h('div', { class: 'stat' }, h('span', { class: 'mono' }, 'Certificates'), h('b', {}, s.certificates || 0)));

  const body = tab === 'enquiries' ? viewEnquiries() : tab === 'feedback' ? viewFeedback() : tab === 'team' ? viewTeam() : tab === 'clients' ? viewClients() : tab === 'work' ? viewWork() : tab === 'certificates' ? viewCertificates() : viewGallery();
  app.replaceChildren(h('div', { class: 'shell' }, sidebar, backdrop, h('main', { class: 'main' }, top, h('div', { class: 'content' }, stats, body))));
}

const confirmDel = async (what, path) => {
  if (!confirm(`Delete this ${what}? This cannot be undone.`)) return;
  try { await api(path, { method: 'DELETE' }); toast('Deleted'); load(); } catch (e) { toast(e.message); }
};

function viewEnquiries() {
  if (!state.enquiries.length) return h('p', { class: 'empty' }, 'No enquiries yet. They will show up here when someone uses the Enquire now form.');
  return h('div', { class: 'list' }, state.enquiries.map(e => {
    const sel = h('select', {
      'aria-label': 'Status',
      onchange: async ev => { try { await api('/api/admin/enquiries/' + e.id, { method: 'PATCH', body: { status: ev.target.value } }); toast('Status updated'); load(); } catch (x) { toast(x.message); } }
    }, ['new', 'contacted', 'closed'].map(v => h('option', { value: v, selected: e.status === v }, v[0].toUpperCase() + v.slice(1))));
    return h('article', { class: 'card' + (e.status === 'new' ? ' new' : '') },
      h('div', { class: 'row' },
        h('div', { class: 'who' }, h('b', {}, e.name), h('div', { class: 'meta' },
          h('a', { href: 'mailto:' + e.email }, e.email), e.phone ? h('a', { href: 'tel:' + e.phone.replace(/[^\d+]/g, '') }, e.phone) : null, h('span', {}, fmt(e.createdAt)))),
        h('span', { class: 'tag' }, e.service || 'Not sure yet')),
      h('p', { class: 'msg' }, e.message),
      h('div', { class: 'acts' }, sel, h('a', { class: 'btn', href: 'mailto:' + e.email + '?subject=' + encodeURIComponent('Re: your enquiry to Visual Vibe') }, 'Reply by email'),
        h('button', { class: 'btn danger', type: 'button', onclick: () => confirmDel('enquiry', '/api/admin/enquiries/' + e.id) }, 'Delete')));
  }));
}

function viewFeedback() {
  if (!state.feedback.length) return h('p', { class: 'empty' }, 'No feedback yet.');
  return h('div', { class: 'list' }, state.feedback.map(f => h('article', { class: 'card' },
    h('div', { class: 'row' }, h('div', { class: 'who' }, h('b', {}, f.name || 'Anonymous'), h('div', { class: 'meta' }, h('span', {}, fmt(f.createdAt)))),
      h('span', { class: 'tag' }, f.approved ? 'Shown on website' : 'Pending'), stars(f.rating)),
    h('p', { class: 'msg' }, f.message),
    h('div', { class: 'acts' },
      h('button', { class: 'btn' + (f.approved ? '' : ' pri'), type: 'button', onclick: async () => { try { await api('/api/admin/feedback/' + f.id, { method: 'PATCH', body: { approved: !f.approved } }); toast(f.approved ? 'Hidden from website' : 'Now showing on website'); load(); } catch (x) { toast(x.message); } } }, f.approved ? 'Hide from website' : 'Show on website'),
      h('button', { class: 'btn danger', type: 'button', onclick: () => confirmDel('feedback', '/api/admin/feedback/' + f.id) }, 'Delete')))));
}

// Resize big photos in the browser before upload (max 1800px, JPEG) so uploads stay small and fast.
// Brand logos stay PNG (kept transparent).
const prepare = (file, max = 1800, png = false, quality = 0.92) => new Promise((resolve, reject) => {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    URL.revokeObjectURL(url);
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    if (!png) { g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); }
    g.drawImage(img, 0, 0, c.width, c.height);
    resolve(png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', quality));
  };
  img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('That file is not a readable image.')); };
  img.src = url;
});

function viewGallery() {
  const file = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', required: true });
  const title = h('input', { maxlength: 80, placeholder: 'e.g. Brand identity for a client' });
  const cap = h('input', { maxlength: 200, placeholder: 'One short line (optional)' });
  const btn = h('button', { class: 'btn pri', type: 'submit' }, 'Upload photo');
  const form = h('form', {
    class: 'up',
    onsubmit: async e => {
      e.preventDefault();
      if (!file.files[0]) return;
      btn.disabled = true; btn.textContent = 'Uploading…';
      try {
        const data = await prepare(file.files[0]);
        await api('/api/admin/gallery', { method: 'POST', body: { title: title.value, caption: cap.value, data } });
        toast('Photo added to the gallery'); load();
      } catch (x) { toast(x.message); btn.disabled = false; btn.textContent = 'Upload photo'; }
    }
  },
    h('label', { class: 'wide' }, h('span', { class: 'mono' }, 'Photo (PNG, JPG or WebP)'), file),
    h('label', {}, h('span', { class: 'mono' }, 'Title'), title),
    h('label', {}, h('span', { class: 'mono' }, 'Caption'), cap),
    h('div', { class: 'wide' }, btn));
  const grid = state.gallery.length
    ? h('div', { class: 'grid' }, state.gallery.map(g => h('figure', { class: 'ph' },
      h('img', { src: g.url, alt: g.title || 'Gallery photo', loading: 'lazy' }),
      h('div', {}, h('b', {}, g.title || 'Untitled'), g.caption ? h('small', {}, g.caption) : null,
        h('button', { class: 'btn danger', type: 'button', onclick: () => confirmDel('photo', '/api/admin/gallery/' + g.id) }, 'Delete')))))
    : h('p', { class: 'empty' }, 'No photos yet. Until you upload some, the website gallery shows service previews.');
  return h('div', {}, form, grid);
}

function viewWork() {
  const title = h('input', { maxlength: 80, required: true, placeholder: 'e.g. Billing software for a retail chain' });
  const cat = h('input', { maxlength: 60, placeholder: 'e.g. Web app, Branding, Marketing' });
  const desc = h('textarea', { maxlength: 600, rows: 3, placeholder: 'A few lines about the project (optional)' });
  const link = h('input', { type: 'url', maxlength: 300, placeholder: 'https://... (optional, a live link or case study)' });
  const file = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', required: true });
  const btn = h('button', { class: 'btn pri', type: 'submit' }, 'Add to Our work');
  const form = h('form', {
    class: 'up',
    onsubmit: async e => {
      e.preventDefault();
      if (!file.files[0]) return;
      btn.disabled = true; btn.textContent = 'Uploading…';
      try {
        const data = await prepare(file.files[0], 1600);
        await api('/api/admin/work', { method: 'POST', body: { title: title.value, category: cat.value, description: desc.value, link: link.value, data } });
        toast('Project added to Our work'); load();
      } catch (x) { toast(x.message); btn.disabled = false; btn.textContent = 'Add to Our work'; }
    }
  },
    h('p', { class: 'wide mono' }, 'Projects here appear on the "Our work" dome on the website. Use a screenshot or cover image of the project.'),
    h('label', {}, h('span', { class: 'mono' }, 'Project title'), title),
    h('label', {}, h('span', { class: 'mono' }, 'Category'), cat),
    h('label', { class: 'wide' }, h('span', { class: 'mono' }, 'Description'), desc),
    h('label', {}, h('span', { class: 'mono' }, 'Link'), link),
    h('label', {}, h('span', { class: 'mono' }, 'Cover image (PNG, JPG or WebP)'), file),
    h('div', { class: 'wide' }, btn));
  const grid = state.work.length
    ? h('div', { class: 'grid' }, state.work.map(w => h('figure', { class: 'ph' },
      h('img', { src: w.image, alt: w.title, loading: 'lazy' }),
      h('div', {}, h('b', {}, w.title), h('small', {}, [w.category, w.link ? 'Has link' : ''].filter(Boolean).join(' · ')),
        h('button', { class: 'btn danger', type: 'button', onclick: () => confirmDel('project', '/api/admin/work/' + w.id) }, 'Delete')))))
    : h('p', { class: 'empty' }, 'No projects yet. Until you add some, the website shows the "Our work" dome with service previews.');
  return h('div', {}, form, grid);
}

function viewClients() {
  const name = h('input', { maxlength: 80, required: true, placeholder: 'Brand name' });
  const file = h('input', { type: 'file', accept: 'image/png' });
  const btn = h('button', { class: 'btn pri', type: 'submit' }, 'Add brand');
  const form = h('form', {
    class: 'up',
    onsubmit: async e => {
      e.preventDefault(); btn.disabled = true; btn.textContent = 'Adding…';
      try {
        const data = file.files[0] ? await prepare(file.files[0], 600, true) : '';
        await api('/api/admin/clients', { method: 'POST', body: { name: name.value, data } });
        toast('Brand added'); load();
      } catch (x) { toast(x.message); btn.disabled = false; btn.textContent = 'Add brand'; }
    }
  },
    h('p', { class: 'wide mono' }, 'Brands appear on the website under "Brands who trust us". Upload the logo as a PNG (transparent background looks best); without a logo the name is shown.'),
    h('label', {}, h('span', { class: 'mono' }, 'Name'), name),
    h('label', {}, h('span', { class: 'mono' }, 'Logo (PNG, optional)'), file),
    h('div', { class: 'wide' }, btn));
  const list = state.clients.length
    ? h('div', { class: 'grid' }, state.clients.map(c => h('figure', { class: 'ph' },
      c.logo ? h('img', { src: c.logo, alt: c.name, loading: 'lazy' }) : null,
      h('div', {}, h('b', {}, c.name),
        h('button', { class: 'btn danger', type: 'button', onclick: () => confirmDel('brand', '/api/admin/clients/' + c.id) }, 'Remove')))))
    : h('p', { class: 'empty' }, 'No brands added yet.');
  return h('div', {}, form, list);
}

function viewCertificates() {
  const title = h('input', { maxlength: 100, required: true, placeholder: 'e.g. Google Cloud Partner Certification' });
  const issuer = h('input', { maxlength: 100, placeholder: 'e.g. Google Cloud, Meta, ISO' });
  const date = h('input', { maxlength: 40, placeholder: 'e.g. Dec 2025' });
  const credentialId = h('input', { maxlength: 80, placeholder: 'e.g. VV-2025-001 (optional)' });
  const desc = h('textarea', { maxlength: 500, rows: 3, placeholder: 'Short description about this certificate (optional)' });
  const link = h('input', { type: 'url', maxlength: 300, placeholder: 'https://... (optional verification URL)' });
  const file = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', required: true });
  const btn = h('button', { class: 'btn pri', type: 'submit' }, 'Add certificate');
  const form = h('form', {
    class: 'up',
    onsubmit: async e => {
      e.preventDefault();
      if (!file.files[0]) return;
      btn.disabled = true; btn.textContent = 'Uploading…';
      try {
        const data = await prepare(file.files[0], 1800);
        await api('/api/admin/certificates', {
          method: 'POST',
          body: {
            title: title.value,
            issuer: issuer.value,
            date: date.value,
            credentialId: credentialId.value,
            description: desc.value,
            link: link.value,
            data
          }
        });
        toast('Certificate added to website'); load();
      } catch (x) { toast(x.message); btn.disabled = false; btn.textContent = 'Add certificate'; }
    }
  },
    h('p', { class: 'wide mono' }, 'Certificates uploaded here appear on the website after Contact and before the Footer. Visitors can click any certificate to view it full-size.'),
    h('label', {}, h('span', { class: 'mono' }, 'Certificate title'), title),
    h('label', {}, h('span', { class: 'mono' }, 'Issued by'), issuer),
    h('label', {}, h('span', { class: 'mono' }, 'Date / Year'), date),
    h('label', {}, h('span', { class: 'mono' }, 'Credential ID'), credentialId),
    h('label', { class: 'wide' }, h('span', { class: 'mono' }, 'Description (optional)'), desc),
    h('label', {}, h('span', { class: 'mono' }, 'Verification link (optional)'), link),
    h('label', {}, h('span', { class: 'mono' }, 'Certificate image (PNG, JPG or WebP)'), file),
    h('div', { class: 'wide' }, btn));
  const list = state.certificates || [];
  const grid = list.length
    ? h('div', { class: 'grid' }, list.map(c => h('figure', { class: 'ph' },
      h('img', { src: c.image, alt: c.title, loading: 'lazy' }),
      h('div', {},
        h('b', {}, c.title),
        h('small', {}, [c.issuer, c.date, c.credentialId ? 'ID: ' + c.credentialId : '', c.link ? 'Has link' : ''].filter(Boolean).join(' · ')),
        h('button', { class: 'btn danger', type: 'button', onclick: () => confirmDel('certificate', '/api/admin/certificates/' + c.id) }, 'Delete')))))
    : h('p', { class: 'empty' }, 'No certificates added yet. Upload your first certificate above.');
  return h('div', {}, form, grid);
}

function viewTeam() {
  const name = h('input', { maxlength: 80, required: true, placeholder: 'Full name' });
  const role = h('input', { maxlength: 80, placeholder: 'e.g. Operations Manager' });
  const level = h('select', {}, h('option', { value: 'manager' }, 'Manager (second row)'), h('option', { value: 'member' }, 'Team member (third row)'));
  const file = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp' });
  const btn = h('button', { class: 'btn pri', type: 'submit' }, 'Add to team');
  const form = h('form', {
    class: 'up',
    onsubmit: async e => {
      e.preventDefault(); btn.disabled = true; btn.textContent = 'Adding…';
      try {
        const data = file.files[0] ? await prepare(file.files[0], 1600, false, 0.94) : '';
        await api('/api/admin/team', { method: 'POST', body: { name: name.value, role: role.value, level: level.value, data } });
        toast('Added to the team'); load();
      } catch (x) { toast(x.message); btn.disabled = false; btn.textContent = 'Add to team'; }
    }
  },
    h('p', { class: 'wide mono' }, 'The founder (Divyansh Nanavati) is fixed at the top. Add managers and team members here.'),
    h('label', {}, h('span', { class: 'mono' }, 'Name'), name),
    h('label', {}, h('span', { class: 'mono' }, 'Role'), role),
    h('label', {}, h('span', { class: 'mono' }, 'Level'), level),
    h('label', {}, h('span', { class: 'mono' }, 'Photo (optional)'), file),
    h('div', { class: 'wide' }, btn));
  const list = state.team.length
    ? h('div', { class: 'grid' }, state.team.map(t => h('figure', { class: 'ph' },
      t.photo ? h('img', { src: t.photo, alt: t.name, loading: 'lazy' }) : null,
      h('div', {}, h('b', {}, t.name), h('small', {}, (t.level === 'manager' ? 'Manager' : 'Team member') + ' · ' + t.role),
        h('button', { class: 'btn danger', type: 'button', onclick: () => confirmDel('person', '/api/admin/team/' + t.id) }, 'Remove')))))
    : h('p', { class: 'empty' }, 'No managers or members added yet. The website shows placeholders until you add some.');
  return h('div', {}, form, list);
}

// start: are we already logged in?
(async () => { try { await api('/api/admin/me'); load(); } catch (e) { showLogin(); } })();
