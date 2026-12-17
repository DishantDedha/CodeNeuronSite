'use client';

import { useEffect, useRef } from 'react';
import { ArrowIcon } from '@/components/ui/icons';
import { stagger } from '@/components/ui/stagger';
import type { Service } from '@/lib/content';
import { finePointer, motionDisabled } from '@/lib/motion/env';
import { fixed } from '@/lib/motion/math';
import { useFrame } from '@/lib/motion/useFrame';

/**
 * The nine services as large rows. On desktop a card follows the cursor over the list and plays the hovered
 * service's illustration. Clicking a row opens the contact form with that need preselected (see LeadForm).
 */
export default function ServiceList({ services, art }: { services: Service[]; art: Record<string, string> }) {
  const peek = useRef<HTMLDivElement>(null);
  const state = useRef({ on: false, mx: 0, my: 0, ox: 0, oy: 0, enabled: false });

  useEffect(() => {
    state.current.enabled = finePointer() && !motionDisabled();
  }, []);

  const show = (index: number) => {
    if (!state.current.enabled || !peek.current) return;
    state.current.on = true;
    peek.current.classList.add('show');
    peek.current.querySelectorAll('.peek-art').forEach((el, k) => el.classList.toggle('on', k === index));
  };
  const hide = () => {
    state.current.on = false;
    peek.current?.classList.remove('show');
  };

  useFrame(() => {
    const s = state.current;
    if (!peek.current || (!s.on && !peek.current.classList.contains('show'))) return;
    s.ox += (s.mx + 28 - s.ox) * 0.16;
    s.oy += (s.my - 107 - s.oy) * 0.16;
    peek.current.style.transform = `translate3d(${fixed(s.ox, 1)}px,${fixed(s.oy, 1)}px,0)`;
  });

  return (
    <>
      <ol
        className="svc-list"
        onPointerLeave={hide}
        onPointerMove={(e) => {
          state.current.mx = e.clientX;
          state.current.my = e.clientY;
        }}
      >
        {services.map((s, i) => (
          <li key={s.slug} data-r="" style={stagger(i % 3)} onPointerEnter={() => show(i)}>
            <a href="#contact" data-need={s.need} data-svc={s.title}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="t">{s.title}</h3>
              <span className="d">{s.text}</span>
              <span className="ar">
                <ArrowIcon />
              </span>
            </a>
          </li>
        ))}
      </ol>
      <div className="peek" aria-hidden="true" ref={peek}>
        {services.map((s) => (
          <div key={s.slug} className="peek-art svc">
            <div className="svc-art" dangerouslySetInnerHTML={{ __html: art[s.slug] ?? '' }} />
          </div>
        ))}
      </div>
    </>
  );
}
