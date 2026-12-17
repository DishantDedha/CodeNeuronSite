import Link from 'next/link';
import { Lockup } from '@/components/ui/icons';
import { site } from '@/lib/content';

/** base is '' on the home page and '/' elsewhere, so section links still land on the home page. */
export default function SiteFooter({ base = '' }: { base?: '' | '/' }) {
  const top = base ? '/' : '#top';
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <a className="logo" href={top} aria-label="CodeNeuron home">
          <Lockup />
        </a>
        <nav aria-label="Footer">
          <a href={`${base}#work`}>Work</a>
          <a href={`${base}#services`}>Services</a>
          <a href={`${base}#process`}>Process</a>
          <a href={`${base}#contact`}>Contact</a>
          <a href={site.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <small>
          <span>
            © {new Date().getFullYear()} {site.name} · {site.office}
          </span>
          <a href={top}>Back to top ↑</a>
        </small>
      </div>
    </footer>
  );
}
