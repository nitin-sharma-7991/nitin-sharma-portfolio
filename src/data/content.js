// All site copy lives here. Keep wording neutral (works for jobs, freelance and agency leads).
// Never name past or current employers.

export const profile = {
  name: 'Nitin Sharma',
  initials: 'NS',
  role: 'Software Engineer · Backend & APIs',
  bio: '4+ years building secure, scalable backends with Laravel, Go and REST APIs, for teams that need systems that simply work.',
  location: 'Based in India · Working with clients worldwide',
  timezone: 'IST (UTC+5:30) · Flexible overlap with US, UK, EU and Gulf hours',
  availability: 'Open to full-time roles and select projects',
  email: 'nitindeveloper7991@gmail.com',
  // Public one-page PDF (no company names). Regenerate from sheet/skills-sheet.html, see README.
  skillsSheet: '/Nitin-Sharma-Project-Skills-Sheet.pdf',
}

export const about = {
  photo: '/portrait.webp',
  title: 'Hi, I’m Nitin.',
  body: 'A backend-focused software engineer based in Gwalior, India, with 4+ years of shipping production systems: railway station automation running at live stations, a government property tax platform, and multi-vendor e-commerce. I work remotely with teams anywhere, communicate clearly in English and Hindi, and care about clean APIs, secure access and software that keeps running quietly.',
  facts: [
    { value: '4+', label: 'years building production software' },
    { value: '3+', label: 'live systems in public use' },
    { value: 'MCA', label: 'Master of Computer Applications' },
  ],
}

export const approach = {
  title: 'Solid backends. Clear workflows. Calm delivery.',
  body: 'I start from the data, the people who use the system and the ways it can fail, then build APIs and workflows that stay fast and predictable under real load. I own the work end to end: schema, API, integrations, deployment and handover.',
  philosophy: {
    label: 'My engineering philosophy',
    body: 'Someone has likely walked this road before me, so my first job is to find the paths they left. When there is no path, that is where real engineering begins: I build one and document it, so the next engineer does not start from zero.',
    // Original line: King T'Challa's UN speech in Black Panther (2018)
    quote: { lead: 'In times of crisis, ', accent: 'the wise build bridges', tail: ', while the foolish build barriers.' },
    source: 'T’Challa, Black Panther (2018)',
  },
  focus: [
    { k: '01', title: 'Secure by design', text: 'JWT and Sanctum auth, role-based access control and hardened REST APIs from day one.' },
    { k: '02', title: 'Workflow automation', text: 'Turning manual, paper-based processes into audited digital flows people trust.' },
    { k: '03', title: 'Performance that holds', text: 'SQL tuning, caching and queue jobs. Up to 40% faster API responses on past work.' },
    { k: '04', title: 'Integrations that just work', text: 'Payment gateways, shipping APIs, real-time notifications and third-party services wired in cleanly.' },
  ],
}

export const stack = [
  { layer: 'Plate 01', group: 'Backend & APIs', items: ['Go', 'Gin', 'PHP', 'Laravel', 'REST APIs', 'JWT', 'Laravel Sanctum'] },
  { layer: 'Plate 02', group: 'Data & Performance', items: ['MySQL', 'PostgreSQL', 'Caching', 'Queue Jobs', 'Query optimisation'] },
  { layer: 'Plate 03', group: 'Frontend', items: ['React.js', 'Vue.js', 'Redux Toolkit', 'JavaScript', 'SockJS / STOMP'] },
  { layer: 'Plate 04', group: 'Tooling & Security', items: ['Docker', 'Git', 'GitHub', 'Postman', 'RBAC', 'API Security'] },
]

export const projects = [
  {
    title: 'SamayRail: Station Master Automation',
    year: '2025–2026',
    summary:
      'Paperless operations software for Indian Railways station masters, in live use at three stations in Bihar, India (Sonpur, Hajipur and Parmanandpur) from 2025 to 2026. Laravel version (live): I built the backend private number module. Stations exchange private numbers (verification codes used between stations), and a task’s status only changes after the number is confirmed in Hindi, then English, then Hindi digits. Spring Boot version: I built the React.js frontend on my own, with SockJS + STOMP for event-driven, real-time data exchange, plus other station registers and modules.',
    metric: { value: '~50%', label: 'less manual station work' },
    tags: ['Laravel', 'PHP', 'REST APIs', 'RBAC'],
    image: '/projects/samayrail.jpg',
    live: 'https://www.samayrail.com/',
  },
  {
    title: 'Property Tax Management System',
    year: '2025',
    summary:
      'A government platform for the Lunglei Municipal Council in Mizoram, India, letting citizens verify, assess and pay property tax online: OTP sign-in, tax assessment, an admin dashboard, Razorpay payment gateway and automatic invoices.',
    metric: { value: 'District-wide', label: 'online property tax collection' },
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Razorpay'],
    image: '/projects/property-tax.jpg',
    live: 'https://property.lmclunglei.com/',
  },
  {
    title: 'SevenOpal: Multi-vendor E-commerce',
    year: '2023',
    summary:
      'A custom Laravel marketplace for natural Australian opals, built before AI coding tools: multiple vendors, multi-currency pricing for international buyers, Pusher real-time notifications and Shiprocket shipping integration. It also applies India’s GST sales tax automatically, splitting it into central and state tax (CGST + SGST) when the manufacturing state matches the buyer’s state.',
    metric: { value: 'CGST + SGST', label: 'automatic India GST tax split' },
    tags: ['Laravel', 'MySQL', 'Pusher', 'Shiprocket API'],
    image: '/projects/sevenopal.jpg',
    live: 'https://www.sevenopal.com/',
  },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/nitin-sharma-7991', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nitinsharma7991', icon: 'linkedin' },
]
