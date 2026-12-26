// All content comes from the Visual Vibe site. Nothing here is invented.
export const BRAND = {
  email: 'visualvibe.space@gmail.com',
  phone: '+91 95860 33313',
  address: 'F-50, 2nd Floor, Atlanta Business Hub, Near Offira Posh, VIP Road, Vesu, Surat 395007',
  instagram: 'https://www.instagram.com/visualvibe.space/',
  instagramHandle: '@visualvibe.space'
};

// Google Maps search used for the map on the site (edit this to move the pin)
export const MAP_QUERY = 'Atlanta Business Hub, Near Offira Posh, VIP Road, Vesu, Surat 395007';

export const FOUNDER = { name: 'Divyansh Nanavati', title: 'Founder', role: 'Full Stack Developer', photo: 'img/founder.jpg' };

export const SERVICES = [  // each service: kind (preview drawing), title, line, and the detail panel content below
  { kind: 'web', title: 'Full Stack Web Development', line: 'Custom, responsive websites built for performance, SEO, and exceptional user experiences.', intro: "From the first screen to the database behind it, we build websites that are fast, easy to use and found on search.", offers: ["Custom, responsive websites", "Built for speed and performance", "SEO-ready from day one", "Smooth, user-friendly experiences"], tools: ["Node.js", "Database", "API Design", "Git", "Performance", "Responsive"] },
  { kind: 'android', title: 'Android & iOS App Development', line: 'Android and iOS applications designed for scalability, security, and seamless functionality.', intro: "Mobile apps that feel natural on every phone and stay dependable as your users grow.", offers: ["Android and iOS applications", "Scalable, secure foundations", "Seamless day-to-day functionality", "Interfaces designed for small screens"], tools: ["Mobile", "UI/UX", "API Design"] },
  { kind: 'digital', title: 'Digital Marketing', line: 'Strategic campaigns and compelling content designed to increase visibility, engagement, and conversions.', intro: "Campaigns and content that put your brand in front of the right people and keep them engaged.", offers: ["Strategic campaigns", "Compelling content", "More visibility for your brand", "Higher engagement and conversions"], tools: [] },
  { kind: 'perf', title: 'Performance Marketing', line: 'Data-driven paid campaigns focused on measurable growth: more leads and better returns on every rupee spent.', intro: "Paid campaigns planned around numbers, so you can see what every rupee brings back.", offers: ["Data-driven paid campaigns", "Measurable growth", "More leads and customers", "Better returns on your spend"], tools: [] },
  { kind: 'agent', title: 'AI Agents Development', line: 'Intelligent AI agents that automate repetitive work and answer your customers around the clock.', intro: "AI agents that take repetitive work off your team and answer your customers when you cannot.", offers: ["Automation of repetitive work", "Customer answers around the clock", "Built around your business"], tools: ["API Design", "Database"] },
  { kind: 'logo', title: 'Branding', line: 'Strategic branding solutions that capture your essence and communicate your values visually.', intro: "A brand that captures your essence and says what you stand for, the moment someone sees it.", offers: ["Strategic branding solutions", "Logo and identity design", "Your values, communicated visually"], tools: ["Adobe Illustrator", "Adobe Photoshop", "CorelDRAW", "Affinity Designer"] },
  { kind: 'billing', title: 'Billing Software Development', line: 'Custom billing and invoicing software that keeps your sales, stock and accounts organised.', intro: "Billing and invoicing software shaped around the way your business sells and keeps its accounts.", offers: ["Custom billing and invoicing", "Sales, stock and accounts kept organised", "Built around how you work"], tools: ["Database", "API Design", "Performance"] }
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
    kind: 'Marketing', name: 'Digital & Performance Marketing', hook: 'Growth you can measure.',
    desc: 'Strategic campaigns and data-driven paid media, built to increase visibility, engagement and conversions.',
    groups: [['Digital Marketing', ['Strategic campaigns', 'Compelling content', 'Engagement']], ['Performance Marketing', ['Paid campaigns', 'Measurable growth', 'Better returns']]],
    url: 'visualvibe.space/growth'
  }
];

export const SKILLS = [
  ['Node.js', 'k'], ['Database', 'k'], ['API Design', 'k'], ['Git', 'k'], ['Performance', 'k'], ['Responsive', 'k'], ['Android Studio', 'k'],
  ['UI/UX', 'b'], ['Mobile', 'b'], ['Adobe Photoshop', 'b'], ['Adobe Illustrator', 'b'], ['CorelDRAW', 'b'], ['Affinity Designer', 'b'], ['Logo & Brand Design', 'b'], ['Nexa', 'b'],
  ['Cinema 4D', 'w'], ['3ds Max', 'w'], ['Substance Painter', 'w'], ['ZBrush', 'w'], ['Blender', 'w'], ['Adobe After Effects', 'w'],
  ['Videography', 'w'], ['Meta Ads', 'w'], ['Digital Marketing', 'w'], ['Performance Marketing', 'w']
];
