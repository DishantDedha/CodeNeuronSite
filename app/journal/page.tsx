import type { Metadata } from 'next';
import Link from 'next/link';
import DocHeader from '@/components/layout/DocHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import SvgSprite from '@/components/layout/SvgSprite';

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Notes on software design and engineering from the CodeNeuron team.',
  alternates: { canonical: '/journal' },
};

export default function JournalPage() {
  return (
    <>
      <SvgSprite />
      <DocHeader />
      <main id="main" className="doc">
        <h1>Journal</h1>
        <p>There are no articles here yet. In the meantime, see <Link href="/#work">what we’ve built</Link> or <Link href="/#contact">tell us about your project</Link>.</p>
      </main>
      <SiteFooter base="/" />
    </>
  );
}
