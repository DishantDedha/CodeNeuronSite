'use client';

import { useRef, type ReactNode } from 'react';
import { clamp, fixed, range } from '@/lib/motion/math';
import { useFrame } from '@/lib/motion/useFrame';

/** Splits "text with *one* italic word" into word spans. */
function words(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  text.split(' ').forEach((token, i) => {
    if (i) out.push(' ');
    const em = token.match(/^\*(.+)\*(.*)$/);
    if (!em) {
      out.push(<span key={i} className="w">{token}</span>);
      return;
    }
    out.push(
      <em key={i}>
        <span className="w">{em[1]}</span>
      </em>,
    );
    if (em[2]) out.push(<span key={`${i}-tail`} className="w">{em[2]}</span>);
  });
  return out;
}

/** The About statement comes into focus word by word, from blurred to sharp, as it scrolls up the screen. */
export default function FocusStatement({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const last = useRef(-1);

  useFrame((_, vh) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.bottom < -50 || r.top > vh) return;
    const p = range(vh * 0.92 - r.top, 0, vh * 0.55 + r.height * 0.4);
    if (Math.abs(p - last.current) < 0.001) return;
    last.current = p;
    const spans = el.querySelectorAll<HTMLElement>('.w');
    const n = spans.length;
    spans.forEach((w, i) => {
      const k = clamp((p * (n + 6) - i) / 6);
      if (k >= 1) {
        if (w.style.opacity !== '1') {
          w.style.opacity = '1';
          w.style.filter = 'none';
        }
        return;
      }
      w.style.opacity = fixed(0.14 + 0.86 * k, 3);
      w.style.filter = `blur(${fixed(7 * (1 - k))}px)`;
    });
  });

  return (
    <h2 className="about-lead" data-focus="" ref={ref}>
      {words(text)}
    </h2>
  );
}
