'use client';

import Link from 'next/link';
import { useEffect } from 'react';

/** Shown if something on a page fails to render. Offers a retry and a way home. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="doc">
      <h1>Something went wrong.</h1>
      <p>Please try again. If it keeps happening, message us on WhatsApp and we&apos;ll look into it.</p>
      <p style={{ marginTop: 32, display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <button className="btn" type="button" onClick={reset}>
          Try again
        </button>
        <Link className="link" href="/">
          Go to the home page
        </Link>
      </p>
    </main>
  );
}
