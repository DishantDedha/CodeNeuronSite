'use client';

import { useEffect, useRef } from 'react';
import { fixed } from '@/lib/motion/math';
import { finePointer, motionDisabled } from '@/lib/motion/env';
import { useFrame } from '@/lib/motion/useFrame';

/**
 * The logo mark as the hero artwork: it draws itself on load (CSS), a blue signal runs inside the strokes,
 * and the whole mark leans toward the pointer. Loops pause while the hero is off screen.
 */
export default function HeroMark() {
  const art = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const pointer = useRef({ tx: 0, ty: 0, px: 0, py: 0, last: '' });

  useEffect(() => {
    const hero = art.current?.closest<HTMLElement>('.hero');
    if (!hero || motionDisabled()) return;
    const io = new IntersectionObserver(([entry]) => hero.classList.toggle('paused', !entry.isIntersecting));
    io.observe(hero);
    const ac = new AbortController();
    if (finePointer()) {
      hero.addEventListener(
        'pointermove',
        (e) => {
          const b = hero.getBoundingClientRect();
          pointer.current.tx = (e.clientX - b.left) / b.width - 0.5;
          pointer.current.ty = (e.clientY - b.top) / b.height - 0.5;
        },
        { signal: ac.signal },
      );
      hero.addEventListener('pointerleave', () => Object.assign(pointer.current, { tx: 0, ty: 0 }), { signal: ac.signal });
    }
    return () => {
      io.disconnect();
      ac.abort();
    };
  }, []);

  useFrame(() => {
    const p = pointer.current;
    if (!tilt.current || art.current?.closest('.hero')?.classList.contains('paused')) return;
    p.px += (p.tx - p.px) * 0.07;
    p.py += (p.ty - p.py) * 0.07;
    const key = fixed(p.px, 4) + fixed(p.py, 4);
    if (key === p.last) return;
    p.last = key;
    tilt.current.style.transform = `rotateY(${fixed(p.px * 16)}deg) rotateX(${fixed(-p.py * 12)}deg)`;
  });

  return (
    <div className="art" aria-hidden="true" ref={art}>
      <div className="tilt" ref={tilt}>
        <svg className="mk mk-shadow" viewBox="10 -20 810 470">
          <use href="#pA" />
          <use href="#pC" />
          <use href="#pJ" />
          <circle cx="758" cy="65" r="37.5" />
        </svg>
        <svg className="mk" viewBox="10 -20 810 470">
          <g className="mk-ink">
            <use href="#pA" className="da" />
            <use href="#pC" className="dc" />
            <use href="#pJ" className="dj" />
          </g>
          <g className="mk-sig">
            <use href="#pA" className="sa" />
            <use href="#pC" className="sc" />
            <use href="#pJ" className="sj" />
          </g>
          <circle className="mk-ring" cx="758" cy="65" r="37.5" />
          <circle className="mk-dot" cx="758" cy="65" r="37.5" />
        </svg>
      </div>
    </div>
  );
}
