'use client';

import { useEffect } from 'react';
import { glideTo, onFrame, startEngine } from '@/lib/motion/engine';
import { lowPower, motionDisabled } from '@/lib/motion/env';

/**
 * Starts the shared animation loop and smooth scrolling once per page, reveals [data-r] elements as they
 * enter the viewport, and lets in-page links glide. Renders nothing.
 */
export default function MotionProvider() {
  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-r]'));
    if (motionDisabled()) {
      reveals.forEach((el) => el.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    reveals.forEach((el) => io.observe(el));

    const stop = startEngine({ smooth: !lowPower() });
    const nav = document.querySelector('.nav');
    const offNav = onFrame(() => nav?.classList.toggle('scrolled', window.scrollY > 4));

    const ac = new AbortController();
    document.addEventListener(
      'click',
      (event) => {
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        const id = link?.getAttribute('href');
        if (!id || id.length < 2) return;
        const target = document.querySelector<HTMLElement>(id);
        if (target && glideTo(target)) {
          event.preventDefault();
          history.replaceState(null, '', id);
        }
      },
      { signal: ac.signal },
    );

    return () => {
      io.disconnect();
      offNav();
      ac.abort();
      stop();
    };
  }, []);
  return null;
}
