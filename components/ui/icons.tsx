/** Icons drawn from the shared SVG sprite (see components/layout/SvgSprite.tsx). */
export const ArrowIcon = () => (
  <svg aria-hidden="true">
    <use href="#arr" />
  </svg>
);

export const WhatsAppIcon = () => (
  <svg aria-hidden="true">
    <use href="#wa" />
  </svg>
);

export const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4.5" width="20" height="15" rx="3" />
    <path d="m3 6 9 7 9-7" />
  </svg>
);

/** The CodeNeuron lockup (mark + wordmark). Takes the current text colour. */
export const Lockup = () => (
  <svg viewBox="0 0 1390 208" aria-hidden="true">
    <use href="#lockup" />
  </svg>
);

export const MoonIcon = () => (
  <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z" />
  </svg>
);

export const SunIcon = () => (
  <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.6v2.2M12 19.2v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
  </svg>
);
