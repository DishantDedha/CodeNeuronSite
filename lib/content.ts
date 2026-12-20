// All site copy lives here, so text changes never need a component edit.

export const site = {
  name: 'CodeNeuron',
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '') || 'https://www.codeneuron.in',
  title: 'CodeNeuron · Software development company in Noida | Web, mobile, SaaS & AI',
  description:
    'CodeNeuron is an in-house team of 20+ designers and engineers in Noida. We design and build web platforms, mobile apps, SaaS products and AI tools for real businesses.',
  shareTitle: 'CodeNeuron · Software built for real businesses',
  shareDescription: 'An in-house team of 20+ in Noida building web platforms, mobile apps, SaaS products and AI tools.',
  email: 'team@codeneuron.in',
  phone: '+91 99582 74049',
  phoneIntl: '+91-9958274049',
  whatsappNumber: '919958274049',
  hours: 'Mon–Sat, 10:00–19:00 IST',
  office: 'Noida, Uttar Pradesh',
  linkedin: 'https://www.linkedin.com/company/code-neuron/',
};

export const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent("Hi CodeNeuron, I'd like to discuss a project.")}`;

export const nav = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
];

export const clients = [
  { src: '/brand/clients/embifi.webp', alt: 'Embifi', width: 112, height: 28 },
  { src: '/brand/clients/gray-mackenzie.webp', alt: 'Gray Mackenzie & Partners', width: 71, height: 40, tall: true },
  { src: '/brand/clients/we4you.webp', alt: 'WE4YOU', width: 78, height: 28 },
];

export const hero = {
  lede: "We're an in-house team of 20+ designers and engineers in Noida. We design and build web platforms, mobile apps, SaaS products and AI tools around how your business actually works.",
};

// *word* marks the one italic word. The statement comes into focus word by word on scroll.
export const about = {
  statement: 'We work as an extended product team. We understand the business *first*, then build software that fits how it actually operates.',
  paragraphs: [
    'Operating since 2026, with 25+ client projects delivered, from liquor e-commerce in Abu Dhabi to emergency blood-donor matching, EV rental operations, AI design tools and test-prep analytics.',
    'Designers, product managers, frontend, backend and app developers, testers and deployers. All 20+ of us are in-house, with no outsourced links.',
  ],
  sectors:
    "We've built for e-commerce, quick commerce, healthcare, fleet rental, EV mobility, fintech, edtech, digital wellbeing, logistics, real estate, law, FMCG, manufacturing and restaurants.",
};

// need = which chip the contact form preselects when a service is clicked
export const services = [
  { slug: 'web', title: 'Web Development', text: 'Custom platforms, admin panels and dashboards', need: 'Web platform' },
  { slug: 'app', title: 'App Development', text: 'Native and cross-platform apps for Android and iOS', need: 'Mobile app' },
  { slug: 'uiux', title: 'UI/UX Design', text: 'Wireframes, prototypes and design systems', need: 'Something else' },
  { slug: 'api', title: 'API Development', text: 'REST APIs and vendor integrations', need: 'Something else' },
  { slug: 'cms', title: 'CMS Development', text: 'Content-managed sites and portals', need: 'Web platform' },
  { slug: 'saas', title: 'SaaS Products', text: 'Multi-tenant platforms with subscriptions', need: 'SaaS product' },
  { slug: 'ai', title: 'AI Agents', text: 'AI assistants and workflow agents', need: 'AI agent or bot' },
  { slug: 'bot', title: 'Bot Development', text: 'Booking, support and sales bots', need: 'AI agent or bot' },
  { slug: 'desktop', title: 'Desktop Apps', text: 'Windows apps (.exe) with offline support', need: 'Something else' },
];

export type Service = (typeof services)[number];

export type Project = {
  slug: string;
  name: string;
  category: string;
  line: string;
  facts: string;
  shot: { src: string; width: number; height: number; alt: string; kind: 'wide' | 'tall' };
};

export const projects: Project[] = [
  { slug: 'gmp', name: 'Gray Mackenzie & Partners', category: 'E-commerce · Abu Dhabi & Al Ain', line: 'Five stores, three apps, one API.', facts: 'Web storefront · Staff CRM · iOS and Android app', shot: { src: '/media/gmp-900.webp', width: 900, height: 498, alt: 'Gray Mackenzie & Partners online store', kind: 'wide' } },
  { slug: 'embifi', name: 'Embifi Rentals', category: 'Fleet rental · EV', line: 'Vehicle rentals, from onboarding to collections.', facts: 'Driver app · Go backend · Next.js dashboard', shot: { src: '/media/embifi-900.webp', width: 900, height: 498, alt: 'Embifi website', kind: 'wide' } },
  { slug: 'mobiui', name: 'MobiUI', category: 'AI · Design SaaS', line: 'Describe an app, get editable screens in seconds.', facts: '10+ styles · Figma export · React export', shot: { src: '/media/mobiui-900.webp', width: 900, height: 498, alt: 'MobiUI home page', kind: 'wide' } },
  { slug: 'resist', name: 'Resist', category: 'Digital wellbeing · Android', line: 'An app blocker that slows down every open.', facts: 'Time limits · Breathing pause · No data collected', shot: { src: '/media/resist-360.webp', width: 360, height: 754, alt: 'Resist home screen with the daily screen-time target', kind: 'tall' } },
  { slug: 'red-express', name: 'Red Express', category: 'Healthcare · Blood donation', line: 'Donor matching a blind user can run end to end.', facts: 'Mobile app · Staff CRM · TalkBack and VoiceOver', shot: { src: '/media/red-express-360.webp', width: 360, height: 754, alt: 'Red Express app welcome screen', kind: 'tall' } },
  { slug: 'bilmockly', name: 'Bilmockly', category: 'EdTech · Test prep', line: 'CAT mock analysis in 30 minutes, not 4 hours.', facts: 'Mock logging · Mark-loss breakdown · Prioritised fixes', shot: { src: '/media/bilmockly-900.webp', width: 900, height: 522, alt: 'Bilmockly home page', kind: 'wide' } },
];

export const steps = [
  { title: 'Excavate', text: 'We dig into the real problem behind the brief before prescribing anything.', output: 'A clear problem brief' },
  { title: 'Architect', text: 'We design the system on paper first, because planning decisions are far cheaper than production fixes.', output: 'System design and plan' },
  { title: 'Build', text: "Fast iterations and real deployments. Staging is live within the first two weeks, so problems surface while they're small.", output: 'Working software on staging' },
  { title: 'Harden', text: 'Code review, load testing, monitoring and documentation. The phase most agencies skip, and the one we spend the most time on.', output: 'A production-ready release' },
];

export const faqs = [
  { q: 'How much does a project cost?', a: 'A focused 0→1 build usually lands between a few lakh and the low tens of lakhs, depending on scope, platforms and integrations. We quote after a short scoping call.' },
  { q: 'How long until something is live?', a: 'A usable first version usually ships in 6–11 weeks, and a staging deploy is up within the first two weeks.' },
  { q: 'Who actually writes the code?', a: 'Our in-house engineers. Every project gets a senior review, and the person on your scoping call is the person in your repository.' },
  { q: 'Do we own the code?', a: 'Yes. Repositories, cloud accounts and domains are yours from day one. No proprietary framework, no handover fee.' },
  { q: 'What happens after launch?', a: 'Take it over with documentation and a walkthrough, or keep us on a monthly retainer for features, monitoring and support.' },
  { q: 'Do you work with teams outside India?', a: 'Yes. We work across time zones with a few hours of daily overlap for calls, standups and reviews.' },
];

export const needs = ['Web platform', 'Mobile app', 'SaaS product', 'AI agent or bot', 'Something else'];
export const budgets = ['Under ₹3 lakh', '₹3–10 lakh', '₹10–25 lakh', '₹25 lakh+'];
