import { Lockup } from '@/components/ui/icons';
import { nav } from '@/lib/content';
import ThemeToggle from './ThemeToggle';

export default function SiteHeader() {
  return (
    <>
      <a className="sr" href="#main">
        Skip to content
      </a>
      <header className="nav">
        <div className="wrap nav-in">
          <a className="logo" href="#top" aria-label="CodeNeuron home">
            <Lockup />
          </a>
          <nav className="nav-links" aria-label="Main">
            {nav.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <a className="btn" href="#contact">
            Start a project
          </a>
        </div>
      </header>
    </>
  );
}
