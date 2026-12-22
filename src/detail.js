import { SERVICES } from './data.js';

// "Explore" panel: more detail for each service, with an enquiry button.
const steps = [['Discuss', 'We listen to your idea and goals.'], ['Plan', 'We map out what to build and how.'], ['Create', 'Our team designs and builds it.'], ['Launch', 'We go live and stay on hand after.']];
// Digital & performance marketing show the full 9-step campaign flow (titles only).
const marketingSteps = ['Client Onboarding', 'Business & Market Research', 'Marketing Strategy', 'Content Planning', 'Creative Production', 'Client Approval', 'Campaign Execution', 'Performance Monitoring', 'Reporting & Optimization'];
const arrow = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

export function initDetail(ctx) {
  const m = document.createElement('div');
  m.className = 'modal'; m.hidden = true;
  m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'dtT');
  m.innerHTML = `<div class="m-back" data-close></div>
    <div class="m-card wide" data-lenis-prevent>
      <button class="m-x" type="button" data-close aria-label="Close">×</button>
      <p class="lab" id="dtKind"></p>
      <h2 id="dtT"></h2>
      <p class="m-sub" id="dtIntro"></p>
      <div class="dt-grid">
        <div><h3 class="mono">What you get</h3><ul class="dt-list" id="dtOffers"></ul></div>
      </div>
      <h3 class="mono">How we work</h3>
      <ol class="dt-steps" id="dtSteps"></ol>
      <button class="pill" type="button" id="dtGo"><span>Enquire about this</span><b class="arr">${arrow}</b></button>
    </div>`;
  document.body.append(m);
  const $ = s => m.querySelector(s);
  let idx = 0;
  m.addEventListener('click', e => { if (e.target.closest('[data-close]')) ctx.modal.close(); });
  $('#dtGo').addEventListener('click', () => {
    const t = SERVICES[idx].title;
    ctx.modal.close();
    setTimeout(() => ctx.openEnquiry(t), 320);
  });
  ctx.openService = i => {
    idx = i;
    const s = SERVICES[i];
    $('#dtKind').textContent = 'Service ' + String(i + 1).padStart(2, '0');
    $('#dtT').textContent = s.title;
    $('#dtIntro').textContent = s.intro || s.line;
    $('#dtOffers').replaceChildren(...(s.offers || [s.line]).map(t => Object.assign(document.createElement('li'), { textContent: t })));
    const mk = ['digital', 'perf'].includes(s.kind);
    const box = $('#dtSteps');
    box.classList.toggle('titles', mk);
    box.innerHTML = mk
      ? marketingSteps.map((t, j) => `<li><em>${String(j + 1).padStart(2, '0')}</em><b>${t}</b></li>`).join('')
      : steps.map((t, j) => `<li><em>0${j + 1}</em><b>${t[0]}</b><span>${t[1]}</span></li>`).join('');
    ctx.modal.open(m);
    m.querySelector('.m-card').scrollTop = 0;
  };
}
