# CodeNeuron website

Marketing site for CodeNeuron (www.codeneuron.in). The home page, privacy policy, journal and 404 page are
prerendered. Email enquiries run on the server through a Next.js Server Action.

**Stack** Next.js 16 (App Router) · React 19 · TypeScript · Lenis (smooth scroll) · plain CSS · no UI or animation framework.

## Getting started

Requires Node 20.9 or newer (`.nvmrc` pins 24).

```bash
npm ci
npm run dev          # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (all routes static) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next core web vitals + TypeScript rules) |
| `npm run typecheck` | TypeScript, no emit |
| `npm run check` | Typecheck, lint and build in one go |
| `npm run generate:svg` | Rebuild `lib/generated/svg.ts` from `assets/` |

## Project structure

```
app/                    Routes, metadata and site-wide files
  layout.tsx            Fonts, metadata, theme boot script, stylesheet order
  page.tsx              Home page (sections + JSON-LD)
  actions/contact.ts    Server-side validation, spam controls and Resend delivery
  journal/page.tsx      Journal placeholder at the original URL
  privacy/page.tsx      Privacy policy
  not-found.tsx         404 page
  error.tsx             Error boundary
  sitemap.ts, robots.ts, manifest.ts, favicon.ico
  fonts/                Instrument Serif and Instrument Sans (self-hosted)
components/
  layout/               Header, footer, theme toggle, SVG sprite, WhatsApp button
  sections/             One file per home page section, plus its interactive parts
  motion/               MotionProvider (starts the animation loop, reveals, smooth links)
  ui/                   Icons and small helpers
lib/
  content.ts            Shared site copy and data (services, projects, FAQ, contact details)
  enquiry.ts            Shared form validation and WhatsApp message formatting
  seo.ts                Structured data (Organization, ProfessionalService, WebSite, FAQPage)
  motion/               Animation engine, frame hook, math and environment helpers
  generated/svg.ts      Generated from assets/ (do not edit by hand)
styles/                 One stylesheet per area, imported in order by app/layout.tsx
assets/                 Source SVGs: logo and service illustrations
public/                 Served files: screenshots, share image, icons, client logos
scripts/                generate-svg.mjs
design/                 Original static prototype, kept for reference only (not deployed)
```

## Common changes

- **Text, services, projects, FAQ, phone, email, hours**: edit `lib/content.ts`. Section introductions live in their components.
- **A project screenshot**: add a WebP to `public/media/` (wide shots 900px wide, phone shots 360px wide)
  and point the project's `shot` at it in `lib/content.ts`.
- **Logo or service illustrations**: edit the SVGs in `assets/`, then run `npm run generate:svg`.
- **Colours and spacing**: `styles/tokens.css` (light and dark themes).

## How the motion works

One `requestAnimationFrame` loop runs the page (`lib/motion/engine.ts`). Lenis advances first, then each
section reads its own position and writes styles directly, so scrolling never goes through React state.
Interactive sections subscribe with `useFrame()`. The Process section is the page's one pinned scroll moment.
Reduced-motion users, and anyone on data saver, get the content with no smooth scrolling or ambient motion.

## Contact form

Email sends a plain-text enquiry via Resend, with the visitor's address as Reply-To. WhatsApp opens a
draft without calling the server or including the email and phone fields. Service and project links prefill
the form. Direct email and WhatsApp links remain available independently.

Copy [.env.example](.env.example) to `.env.local` for local delivery and set the same variables in the
appropriate Vercel environments. Use a separate test inbox for previews.

| Variable | Use |
|---|---|
| `RESEND_API_KEY` | Server-only API key with sending access |
| `LEAD_INBOX_EMAIL` | Server-only recipient for project enquiries |
| `LEAD_FROM_EMAIL` | Sender on a [verified domain](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain). The default Resend test sender only delivers to the account owner. |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin, defaulting to `https://www.codeneuron.in` |

Missing credentials or a failed send leave the draft intact and offer WhatsApp. The server checks a
honeypot, validates the fields and limits delivery attempts to five per IP per ten-minute window per
running instance. This in-memory limit resets on restart and is not shared across instances. Identical
requests in the same window use the same Resend idempotency key.

## SEO and performance

- Metadata, canonical URLs, Open Graph and Twitter cards through the Next.js Metadata API.
- JSON-LD for the business, website and FAQ; `sitemap.xml` and `robots.txt` generated from `app/`.
- Self-hosted fonts through `next/font` (no layout shift), images through `next/image` (AVIF and WebP).
- Security headers and a Content Security Policy in `next.config.ts`; revalidation for unversioned assets in `/media` and `/brand`.
- Measured on a throttled mobile profile: LCP about 0.8s, CLS 0.

## Deploying to Vercel

1. Confirm which existing Vercel project serves `www.codeneuron.in`. Keep the apex redirect to `www`.
2. Check the environment variables above. Use the Next.js preset with server support for the email action.
3. Verify email delivery and Reply-To in a preview. Check WhatsApp and the permanent redirects from
   `/work`, `/services`, `/about` and `/contact` to their home page sections. `/journal` stays available.
4. After launch, check `https://www.codeneuron.in/sitemap.xml` in Google Search Console.
