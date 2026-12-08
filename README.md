# Codeneuron

Marketing site for Codeneuron — [codeneuron.in](https://codeneuron.in).

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · deployed on Vercel.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000.

## Environment variables

Set these in **Vercel → Settings → Environment Variables** as well as locally.

| Variable | Required | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | yes, in production | Canonical site URL. Without it, `sitemap.xml`, `robots.txt` and every canonical tag point at the `vercel.app` domain, so Google indexes that instead of `codeneuron.in`. |
| `RESEND_API_KEY` | yes, for the contact form | API key from [resend.com](https://resend.com). The free tier covers 3,000 emails/month. |
| `LEAD_INBOX_EMAIL` | yes, for the contact form | Where contact-form leads are delivered. Deliberately **not** in the codebase, so the address is never shipped to the browser or committed to git. |
| `LEAD_FROM_EMAIL` | no | Sender address. Defaults to Resend's shared `onboarding@resend.dev`, which can only deliver to the Resend account owner's own address. Point this at an address on a domain verified in Resend to send anywhere. |

If `RESEND_API_KEY` or `LEAD_INBOX_EMAIL` is missing, the contact form **does not**
report success — it shows the phone-number fallback and logs a server-side error.
That is deliberate: a lead silently dropped is worse than a visible failure.

## Project layout

```
app/
  actions/contact.js   Server Action that delivers contact-form leads
  layout.jsx           Fonts, metadata, JSON-LD structured data, chrome
  globals.css          Brand tokens + glass/aurora utilities
components/
  layout/              Header, Footer, Logo, ThemeToggle
  primitives/          Aurora backdrop, SectionHeading, NodeNetwork, icons
  sections/            Home-page bands
lib/
  content.js           All copy and contact details — edit text here, not in JSX
  site.js              Canonical URL + per-page metadata helper
```

**Copy lives in `lib/content.js`.** Phone numbers, service descriptions, FAQs and
the footer are all data; the components only render it.

## Design system

Brand colours are sampled from the logo and defined once in `app/globals.css`:

| Token | Value | Use |
| --- | --- | --- |
| `--brand-1` | `#7911EC` | Violet — gradient start |
| `--brand-2` | `#B405CE` | Purple — gradient middle, accents |
| `--brand-3` | `#D9078E` | Magenta — gradient end |

Semantic tokens (`--bg`, `--fg`, `--muted`, `--line`, `--glass-*`) are redefined
under `.dark`, and exposed to Tailwind through `@theme inline` — so `bg-bg`,
`text-fg` and `border-line` follow the theme with no `dark:` twin needed.

Two gotchas worth knowing before editing the CSS:

- The glass classes live in `@layer components`, **not** `@layer utilities`.
  `.glass` sets `position: relative`; from the utilities layer it would outrank
  Tailwind's own `absolute` / `fixed` on the same element and collapse it.
- Theme overrides use `.dark`, not `:where(.dark)`. `:where()` has zero
  specificity, so `:root` would win and dark mode would never apply.

## Logo assets

`public/logo.png` and `public/logo-dark.png` are the same wordmark; the dark
variant has the near-black ink lifted to off-white so it reads on a dark
background. Both are swapped with CSS rather than JavaScript, so the right one
paints on the first frame. `public/mark.png` is the infinity mark alone, used
for the app icon and favicon.

## Scripts

```bash
npm run dev     # dev server
npm run build   # production build
npm start       # serve the production build
npm run lint    # eslint
```
