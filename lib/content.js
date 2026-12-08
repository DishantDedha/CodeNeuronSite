export const nav = {
  links: [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Journal', href: '/journal' },
  ],
  cta: { label: 'Start a project', href: '/contact' },
}

/*
 * Contact channels. `tel` is the dial string, `display` is what a human reads,
 * `wa` is the wa.me path (country code, no +, no spaces).
 * No email address is listed on purpose — the public mailbox isn't settled yet,
 * so the form and the phones are the routes in.
 */
export const channels = {
  phones: [
    { display: '+91 87084 68910', tel: '+918708468910', wa: '918708468910', name: 'Dishant' },
    { display: '+91 99582 74049', tel: '+919958274049', wa: '919958274049', name: 'Sales' },
  ],
  linkedin: 'https://www.linkedin.com/company/code-neuron/',
  hours: 'Mon–Sat, 10:00–19:00 IST',
  location: 'India · working with teams worldwide',
}

export const hero = {
  eyebrow: 'Software development studio',
  headline: ['Software built by', 'people who give', 'a damn.'],
  sub: 'We design and ship production-grade web, mobile and AI products — for founders and teams who need it done properly the first time.',
  primaryCTA: { label: 'Start a project', href: '/contact' },
  secondaryCTA: { label: 'See our work', href: '/work' },
  stats: [
    { value: '40+', label: 'Products shipped' },
    { value: '11wk', label: 'Average 0→1 build' },
    { value: '100%', label: 'Senior engineers' },
    { value: '<1d', label: 'Reply time' },
  ],
}

export const capabilities = {
  heading: 'What we build',
  sub: 'Six things. Each one done properly.',
  items: [
    {
      slug: 'web',
      title: 'Web Applications',
      tagline: 'The product your customers actually log into.',
      description:
        'Dashboards, marketplaces, internal tools and customer portals. We build in Next.js and React, with server rendering where it earns its keep and a real design system underneath so the tenth screen looks like the first.',
      deliverables: [
        'Component library and design system',
        'Auth, roles and permissions',
        'Payments and subscription billing',
        'Admin panel and audit trails',
        'SEO, analytics and Core Web Vitals',
      ],
      tech: 'Next.js · React · TypeScript · PostgreSQL · Stripe · Edge functions',
      snippet: `// Optimistic updates. Zero jank.\nawait mutate(data, { revalidate: false })`,
    },
    {
      slug: 'mobile',
      title: 'Mobile Apps',
      tagline: 'iOS and Android, shipped to both stores.',
      description:
        "React Native and Expo when cross-platform makes sense. Swift or Kotlin when it doesn't. We won't upsell you the wrong stack to pad the scope — and we handle the parts teams forget: store review, OTA updates, crash reporting and push.",
      deliverables: [
        'One codebase, both app stores',
        'Offline-first data and sync',
        'Push notifications and deep links',
        'Over-the-air updates without a release',
        'Store submission and review handling',
      ],
      tech: 'React Native · Expo · Swift · Kotlin · EAS · Firebase',
      snippet: `// One codebase. Two stores.\nexport default Platform.select({\n  ios: IOSComponent,\n  android: AndroidComponent,\n})`,
    },
    {
      slug: 'ai',
      title: 'AI Integration',
      tagline: 'Not "AI-powered" — actually wired up correctly.',
      description:
        'We put language models into real workflows: retrieval over your own documents, agents that call your internal tools, extraction pipelines that replace manual data entry. With evaluation, cost controls and fallbacks built in from day one, because a demo that works once is not a product.',
      deliverables: [
        'RAG over your own documents',
        'Tool-calling agents wired to your systems',
        'Evaluation harness and regression tests',
        'Token budgets, caching and cost dashboards',
        'Fallbacks, retries and graceful degradation',
      ],
      tech: 'Claude · Anthropic SDK · pgvector · embeddings · evals · streaming',
      snippet: `const res = await anthropic.messages.create({\n  model: 'claude-opus-5-5',\n  max_tokens: 4096,\n  messages: thread,\n})`,
    },
    {
      slug: 'backend',
      title: 'Backend & APIs',
      tagline: 'The boring infrastructure, done correctly.',
      description:
        'Authentication, payments, third-party integrations, background jobs, webhooks. The layer nobody demos and everybody depends on. We write it with tests, monitoring and documentation so you stop thinking about it.',
      deliverables: [
        'REST and GraphQL APIs with versioning',
        'Background jobs and scheduled work',
        'Webhook delivery with retries',
        'Test suites and CI pipelines',
        'Containerised deploys and rollback',
      ],
      tech: 'Node.js · FastAPI · Go · Django · Postgres · Redis · Docker',
      snippet: `@router.post("/checkout")\nasync def create_session(\n  body: CheckoutBody,\n  user: User = Depends(get_user),\n):\n    return stripe.checkout.Session.create(...)`,
    },
    {
      slug: 'data',
      title: 'Data & Analytics',
      tagline: 'You can only improve what you can measure.',
      description:
        'ETL pipelines, warehouses, dashboards and real-time analytics. We make sure the numbers your team argues over are actually correct, and that pulling a new one takes minutes rather than a sprint.',
      deliverables: [
        'Event tracking plan and instrumentation',
        'ETL pipelines into a warehouse',
        'Executive and operational dashboards',
        'Data quality checks and alerting',
        'Self-serve reporting for non-engineers',
      ],
      tech: 'PostgreSQL · ClickHouse · dbt · Metabase · Redis · Airflow',
      snippet: `SELECT\n  user_id,\n  date_trunc('week', created_at) AS week,\n  COUNT(*) AS events\nFROM events\nGROUP BY 1, 2\nORDER BY 2 DESC`,
    },
    {
      slug: 'systems',
      title: 'Systems Design',
      tagline: 'Architecture reviews and technical due diligence.',
      description:
        "Scaling plans, cost audits, security reviews, and an honest second opinion before you commit to a rewrite. We've seen what happens when these decisions get deferred — and we've cleaned up the aftermath more than once.",
      deliverables: [
        'Architecture review with a written report',
        'Scaling and cost-reduction plan',
        'Security and dependency audit',
        'Technical due diligence for investors',
        'Migration plan with a rollback path',
      ],
      tech: 'AWS · GCP · Docker · Kubernetes · Terraform · observability',
      snippet: `# C4 — Container View\nSystem  --> API     : HTTPS/443\nAPI     --> DB      : TCP/5432\nAPI     --> Cache   : TCP/6379\nAPI     --> Queue   : AMQP`,
    },
  ],
}

export const engagements = {
  heading: 'How we engage',
  sub: 'Three shapes. Pick the one that fits the problem.',
  items: [
    {
      name: 'Fixed-scope build',
      best: 'Best for 0→1 products and well-defined feature work',
      body: 'We scope it properly, quote it once, and ship to a date. You know the number before we start, and scope changes are priced openly rather than absorbed in silence.',
      meta: 'Typically 6–16 weeks',
    },
    {
      name: 'Embedded team',
      best: 'Best for teams that need senior capacity now',
      body: 'One to four of our engineers join your standups, your repo and your roadmap. Same rituals as your in-house team, no ramp-up tax, no account manager in the middle.',
      meta: 'Monthly, 1-month notice',
    },
    {
      name: 'Review & advisory',
      best: 'Best for a second opinion before a big decision',
      body: 'Architecture review, due diligence, or a cost and scaling audit. You get a written report with findings ranked by severity, and a call to walk through it.',
      meta: 'Typically 1–2 weeks',
    },
  ],
}

export const work = {
  heading: 'Selected work',
  sub: "A sample of what we've shipped.",
  items: [
    {
      name: 'Red Express',
      outcome: 'Emergency blood-donor matching that a blind user can run end to end.',
      description:
        'Patients post an urgent blood request and nearby donors of the right group are notified to accept or decline. Staff work the phones from a CRM to reach donors and retire unreachable numbers. Accessibility was a build constraint, not an audit: every control is labelled for TalkBack and VoiceOver, and every state change is announced.',
      tags: ['Healthcare', 'React Native', 'Next.js', 'PostgreSQL'],
      accent: '#3b0d0d',
    },
    {
      name: 'Majestic Press',
      outcome: 'A laundry and pressing business run from one app and one admin panel.',
      description:
        'On-demand pickup and delivery for localities in Odisha. Customers book from an Expo app with OTP login; the owner manages the catalogue, pricing and orders from a Next.js admin with an audited order state machine. 164 backend tests, containerised, with CI and over-the-air app updates.',
      tags: ['On-demand services', 'Expo', 'Node.js', 'MongoDB'],
      accent: '#0f1e3a',
    },
    {
      name: 'Embifi',
      outcome: 'Vehicle rentals for drivers, from onboarding to collections.',
      description:
        'Operations platform for Embifi Rentals. A driver app for check-ins, documents and payments; a Go backend handling GPS tracking, credit checks, payment schedules and notifications; and a Next.js dashboard for managing drivers, vehicles, orders and spare parts.',
      tags: ['Mobility', 'Go', 'React Native', 'Next.js'],
      accent: '#0c2a1f',
    },
    {
      name: 'GMP',
      outcome: 'Liquor delivery in Delhi with stock tracked store by store.',
      description:
        'E-commerce platform with a web storefront, a staff CRM, and one mobile app that serves both customers and delivery partners. Django REST backend with stock held per store, Redis-backed activity logging and rate limiting, and a single API contract shared by all three clients.',
      tags: ['E-commerce', 'Django', 'Next.js', 'Expo'],
      accent: '#2a1a0a',
    },
  ],
}

export const process = {
  heading: 'How we work',
  sub: 'Four phases. No surprises in the last one.',
  steps: [
    {
      num: '01',
      title: 'Excavate',
      body: "We dig until we understand the actual problem — not the described one. Most briefs are symptoms. The real work is finding what's underneath before we prescribe anything.",
    },
    {
      num: '02',
      title: 'Architect',
      body: 'We design the system on paper before touching a keyboard. Decisions made in the planning phase are cheap. Decisions made in production cost three sprints and a post-mortem.',
    },
    {
      num: '03',
      title: 'Build',
      body: "Fast iterations. Real deploys. No 'it works on my machine.' We ship to staging early so surprises surface while they're still small problems.",
    },
    {
      num: '04',
      title: 'Harden',
      body: "Code review, load testing, monitoring, documentation. The work most agencies skip is the work we spend the most time on. That's not accidental — it's why our projects stay running.",
    },
  ],
}

export const manifesto = {
  statement: 'Software is not a deliverable.\nIt is a decision you will live\nwith for ten years.',
  attribution: '— how we think about every engagement',
}

export const ctaStrip = {
  question: 'Have something to build?',
  sub: 'Tell us about it, or just call. We respond within one business day.',
  cta: 'Start a project',
}

export const faqs = {
  heading: 'Questions we get asked',
  items: [
    {
      q: 'How much does a project cost?',
      a: 'A focused 0→1 build typically lands between a few lakh and the low tens of lakhs depending on scope, platforms and integrations. We quote after a scoping call, not before — a number given without understanding the problem is a guess, and guesses get revised upward later.',
    },
    {
      q: 'How long until something is live?',
      a: 'A usable first version usually ships in 6–11 weeks. We deploy to staging in the first fortnight so you are looking at running software, not slide decks, for most of the engagement.',
    },
    {
      q: 'Who actually writes the code?',
      a: 'Senior engineers. We do not staff projects with juniors and have a senior review it at the end. The person in your scoping call is the person in your repository.',
    },
    {
      q: 'Do we own the code?',
      a: 'Entirely. Your repositories, your cloud accounts, your domains, from day one. There is no proprietary framework you have to keep paying us for, and no handover fee at the end.',
    },
    {
      q: 'What happens after launch?',
      a: 'Your choice. Some clients take the keys and run it themselves — we hand over documentation and a walkthrough. Others keep us on a monthly retainer for features, monitoring and support.',
    },
    {
      q: 'Do you work with teams outside India?',
      a: 'Yes. We work with clients across time zones and keep a few hours of daily overlap with yours. Calls, standups and reviews happen at a time that works for you.',
    },
  ],
}

export const footerContent = {
  tagline: 'Production-grade software for companies that want it done right the first time.',
  columns: [
    {
      heading: 'Company',
      links: [
        { label: 'Work', href: '/work' },
        { label: 'Services', href: '/services' },
        { label: 'About', href: '/about' },
        { label: 'Journal', href: '/journal' },
      ],
    },
    {
      heading: 'Connect',
      links: [
        { label: 'Contact', href: '/contact' },
        { label: 'LinkedIn', href: channels.linkedin },
      ],
    },
  ],
  copyright: `© ${new Date().getFullYear()} Codeneuron.`,
  legal: 'No templates were harmed.',
}

export const services = {
  heading: 'What we do',
  sub: 'A full-stack development studio. Not a jack-of-all-trades agency.',
  items: capabilities.items,
}

export const about = {
  heading: "We're engineers\nwho ship things.",
  sub: 'Not consultants who PowerPoint about things.',
  story: [
    'Codeneuron was built out of frustration. Too many projects were being delivered late, delivered wrong, or delivered once and never touched again. We knew we could do better — so we did.',
    "We're a small, senior team. We don't hire generalists and call them specialists. Every person who touches your project has shipped real software, at real scale, with real consequences.",
    'We work with a small number of clients at a time so that each one gets our full attention. That is not a pitch — it is a constraint we enforce, and the reason we sometimes say no.',
    'Most of our work arrives through referral from people we have built for before. That is the only growth strategy we have ever needed, and it only works if the last project still runs.',
  ],
  principles: [
    {
      title: 'Specificity over abstraction',
      body: 'We name the actual thing. Not "modern cloud infrastructure" — Postgres on RDS behind an ALB with automated failover.',
    },
    {
      title: 'Fewer, better clients',
      body: 'We cap our active engagements so every project gets senior attention. Not junior execution reviewed by a senior at the end.',
    },
    {
      title: 'Brutal honesty',
      body: "If you don't need a mobile app yet, we'll tell you. If your architecture has a problem, we'll name it before we start.",
    },
    {
      title: 'Code that lasts',
      body: 'We write code the next engineer wants to inherit. Not code that works today and breaks when someone tries to read it in six months.',
    },
    {
      title: 'You own everything',
      body: 'Your repos, your cloud, your domains, from the first commit. No proprietary lock-in and no handover fee.',
    },
    {
      title: 'Ship, then harden',
      body: 'Staging deploys in the first fortnight. Problems found early are bugs; problems found late are rewrites.',
    },
  ],
}

export const contact = {
  heading: "Let's talk.",
  sub: "Tell us what you're building — or skip the form and just call. Either way you'll hear back from an engineer, not a sales desk.",
  steps: [
    {
      num: '01',
      title: 'You get in touch',
      body: 'Fill in the form, call either number, or message us on LinkedIn. A rough idea is enough — you do not need a specification.',
    },
    {
      num: '02',
      title: 'We reply within one business day',
      body: 'A real reply from the engineer who would run your project, with first questions and whether we think we are the right fit.',
    },
    {
      num: '03',
      title: 'A 30-minute scoping call',
      body: 'We dig into the problem, the constraints and the deadline. No slides, no discovery invoice. If we are not right for it, we say so and point you elsewhere.',
    },
    {
      num: '04',
      title: 'A written proposal',
      body: 'Scope, approach, timeline and a fixed number — usually within three working days of the call. Then you decide.',
    },
  ],
  projectTypes: [
    'New product / 0→1',
    'Existing product / feature work',
    'Architecture review',
    'AI integration',
    'Mobile app',
    'Other',
  ],
  budgets: [
    'Under ₹5L',
    '₹5L – ₹15L',
    '₹15L – ₹40L',
    '₹40L+',
    'Not sure yet',
  ],
}
