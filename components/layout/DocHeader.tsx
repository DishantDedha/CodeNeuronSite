import Link from 'next/link';
import { Lockup } from '@/components/ui/icons';

/** Slim header for secondary pages (privacy, not found). */
export default function DocHeader() {
  return (
    <header className="wrap doc-top">
      <Link className="logo" href="/" aria-label="CodeNeuron home">
        <Lockup />
      </Link>
      <Link className="back" href="/">
        Back to home
      </Link>
    </header>
  );
}
