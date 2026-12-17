import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { site } from '@/lib/content';
// Stylesheets in cascade order: tokens first, then base, then one file per area.
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/header.css';
import '@/styles/hero.css';
import '@/styles/about.css';
import '@/styles/services.css';
import '@/styles/service-art.css';
import '@/styles/work.css';
import '@/styles/process.css';
import '@/styles/faq.css';
import '@/styles/contact.css';
import '@/styles/footer.css';
import '@/styles/whatsapp.css';
import '@/styles/theme-bands.css';
import '@/styles/doc.css';

const serif = localFont({
  src: [
    { path: './fonts/instrument-serif-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-serif-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-serif',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

const sans = localFont({
  src: './fonts/instrument-sans-normal.woff2',
  weight: '400 600',
  variable: '--font-sans',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
});

const shareImage = {
  url: '/media/codeneuron-share.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: site.shareTitle,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_IN',
    url: '/',
    title: site.shareTitle,
    description: site.shareDescription,
    images: [shareImage],
  },
  twitter: { card: 'summary_large_image', title: site.shareTitle, description: site.shareDescription, images: [shareImage] },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/brand/favicon.svg', type: 'image/svg+xml' }],
    apple: '/brand/apple-touch-icon.png',
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0B0B0C' },
  ],
  colorScheme: 'light dark',
};

// Runs before first paint: applies the saved or system theme, marks JS as on, and switches motion off
// for reduced-motion users or when the page is embedded.
const boot = `(function(){var d=document.documentElement,t;d.classList.add('js');try{t=localStorage.getItem('cn-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.dataset.theme=t;d.classList.toggle('static',self!==top||matchMedia('(prefers-reduced-motion: reduce)').matches)})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
