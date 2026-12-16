// All content comes from the Visual Vibe site. Nothing here is invented.
export const BRAND = {
  email: 'visualvibe.space@gmail.com',
  phone: '+91 96019 82190',
  address: '123, Aagam Viviana, Vesu, Surat'
};

export const SERVICES = [
  { kind: 'web', title: 'Full Stack Web Development', line: 'Custom, responsive websites built for performance, SEO, and exceptional user experiences.' },
  { kind: 'android', title: 'Android & iOS App Development', line: 'Android and iOS applications designed for scalability, security, and seamless functionality.' },
  { kind: 'digital', title: 'Digital Marketing', line: 'Strategic campaigns and compelling content designed to increase visibility, engagement, and conversions.' },
  { kind: 'perf', title: 'Performance Marketing', line: 'Data-driven paid campaigns focused on measurable growth: more leads and better returns on every rupee spent.' },
  { kind: 'agent', title: 'AI Agents Development', line: 'Intelligent AI agents that automate repetitive work and answer your customers around the clock.' },
  { kind: 'logo', title: 'Branding', line: 'Strategic branding solutions that capture your essence and communicate your values visually.' },
  { kind: 'billing', title: 'Billing Software Development', line: 'Custom billing and invoicing software that keeps your sales, stock and accounts organised.' }
];

// Sales dial, 0 to 100
export const SALES = [
  { v: 0, period: 'Stage 01 · 0', title: 'The idea', place: 'Enquiry', line: 'Every project starts with a conversation about your idea.' },
  { v: 25, period: 'Stage 02 · 25', title: 'Strategy & branding', place: 'Branding', line: 'We shape the identity and the plan behind your idea.' },
  { v: 50, period: 'Stage 03 · 50', title: 'Build', place: 'Web, apps, AI agents & billing software', line: 'Everything is built to perform, from the first screen to the last.' },
  { v: 75, period: 'Stage 04 · 75', title: 'Grow', place: 'Digital & performance marketing', line: 'Campaigns that bring attention, leads and customers.' },
  { v: 100, period: 'Stage 05 · 100', title: 'Sales', place: 'From 0 to 100', line: 'Your idea, turned into real sales.' }
];

export const EXPERTISE = [
  {
    kind: 'Engineering', name: 'Web & App Engineering', hook: 'Technology that performs.',
    desc: 'Custom, responsive websites and apps built for performance, SEO, and exceptional user experiences.',
    groups: [['Backend', ['Node.js', 'Database', 'API Design']], ['Workflow', ['Git', 'Performance', 'Responsive']], ['Experience', ['UI/UX', 'Mobile']]],
    url: 'visualvibe.space/web'
  },
  {
    kind: 'Design', name: 'Graphic & Brand Design', hook: 'Brands that say it visually.',
    desc: 'Strategic branding solutions that capture your essence and communicate your values visually.',
    groups: [['Raster & vector', ['Adobe Photoshop', 'Adobe Illustrator']], ['Layout & identity', ['CorelDRAW', 'Affinity Designer']], ['Services', ['Branding']]],
    url: 'visualvibe.space/design'
  },
  {
    kind: '3D & Motion', name: '3D & Motion', hook: 'Cinematic quality.',
    desc: '3D modelling, sculpting and motion tools our team uses to bring visuals to life.',
    groups: [['3D modelling', ['Cinema 4D', '3ds Max', 'Blender']], ['Sculpt & texture', ['ZBrush', 'Substance Painter']], ['Motion', ['Adobe After Effects']]],
    url: 'visualvibe.space/motion'
  }
];

export const SKILLS = [
  ['Node.js', 'k'], ['Database', 'k'], ['API Design', 'k'], ['Git', 'k'], ['Performance', 'k'], ['Responsive', 'k'],
  ['UI/UX', 'b'], ['Mobile', 'b'], ['Adobe Photoshop', 'b'], ['Adobe Illustrator', 'b'], ['CorelDRAW', 'b'], ['Affinity Designer', 'b'],
  ['Cinema 4D', 'w'], ['3ds Max', 'w'], ['Substance Painter', 'w'], ['ZBrush', 'w'], ['Blender', 'w'], ['After Effects', 'w']
];
