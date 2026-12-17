import Link from 'next/link';
import type { Metadata } from 'next';
import DocHeader from '@/components/layout/DocHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import SvgSprite from '@/components/layout/SvgSprite';
import { whatsappUrl } from '@/lib/content';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <SvgSprite />
      <DocHeader />
      <main id="main" className="doc">
        <h1>
          This page doesn&apos;t <em>exist</em>.
        </h1>
        <p>The link may be old, or the address may have a typo. Everything about CodeNeuron is on our home page.</p>
        <p style={{ marginTop: 32, display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          <Link className="btn" href="/">
            Go to the home page
          </Link>
          <a className="link" href={whatsappUrl}>
            Or message us on WhatsApp
          </a>
        </p>
      </main>
      <SiteFooter base="/" />
    </>
  );
}
