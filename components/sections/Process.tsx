'use client';

import { useRef } from 'react';
import { steps } from '@/lib/content';
import { clamp, easeOutCubic, fixed, range } from '@/lib/motion/math';
import { useFrame } from '@/lib/motion/useFrame';

// The route: five nodes on a gentle wave, four legs (one per phase).
const POINTS: [number, number][] = [
  [0, 160],
  [300, 50],
  [600, 160],
  [900, 50],
  [1200, 160],
];
const LEGS = POINTS.slice(1).map(([x1, y1], i) => {
  const [x0, y0] = POINTS[i];
  return `M${x0} ${y0} C${x0 + 150} ${y0} ${x1 - 150} ${y1} ${x1} ${y1}`;
});
const GHOST = 'M0 160 ' + LEGS.map((d) => d.split(' ').slice(2).join(' ')).join(' ');
// 0.06–0.92 of the pinned scroll: the four legs draw in turn, a quarter each.
const WINDOW: [number, number] = [0.06, 0.92];

/** The page's one pinned scroll moment: the route draws itself, a blue rider follows, each phase lights up. */
export default function Process() {
  const section = useRef<HTMLElement>(null);
  const rider = useRef<SVGGElement>(null);
  const legs = useRef<SVGPathElement[]>([]);
  const nodes = useRef<SVGCircleElement[]>([]);
  const items = useRef<HTMLLIElement[]>([]);
  const memo = useRef({ p: -1, active: -1, lens: [] as number[] });

  useFrame((_, vh) => {
    const el = section.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const p = clamp(-r.top / Math.max(1, r.height - vh));
    const m = memo.current;
    if (Math.abs(p - m.p) < 0.00005) return;
    m.p = p;
    if (!m.lens.length) m.lens = legs.current.map((l) => l.getTotalLength());
    const u = range(p, ...WINDOW) * legs.current.length;
    const active = clamp(Math.floor(u), 0, legs.current.length - 1);
    legs.current.forEach((leg, i) => {
      const k = easeOutCubic(clamp(u - i));
      leg.style.strokeDashoffset = String(1 - k);
      if (i === active && rider.current) {
        const pt = leg.getPointAtLength(m.lens[i] * k);
        rider.current.setAttribute('transform', `translate(${fixed(pt.x, 1)} ${fixed(pt.y, 1)})`);
      }
    });
    nodes.current.forEach((n, i) => n.classList.toggle('reached', i === 0 ? u > 0 : u >= i));
    if (active !== m.active) {
      m.active = active;
      items.current.forEach((li, i) => {
        li.classList.toggle('on', i === active);
        li.classList.toggle('done', i < active);
      });
    }
  });

  return (
    <section className="process" id="process" aria-labelledby="proc-h" ref={section}>
      <div className="pin">
        <div className="wrap">
          <div className="head" style={{ marginBottom: 0 }}>
            <div>
              <p className="eyebrow">How we work</p>
              <h2 className="h2" id="proc-h">
                From first call to <em>launch</em>.
              </h2>
            </div>
            <p className="note">Four phases, no skipped steps. Planning decisions are cheaper than production fixes, so we make them early.</p>
          </div>
          <svg className="route" viewBox="-12 0 1224 210" aria-hidden="true">
            <path className="ghost" d={GHOST} />
            {LEGS.map((d, i) => (
              <path key={d} className="leg" pathLength={1} d={d} ref={(el) => { if (el) legs.current[i] = el; }} />
            ))}
            {POINTS.map(([x, y], i) => (
              <circle key={`${x}-${y}`} className="node" cx={x} cy={y} r={7} ref={(el) => { if (el) nodes.current[i] = el; }} />
            ))}
            <g className="rider" transform="translate(0 160)" ref={rider}>
              <circle className="halo" r={20} />
              <circle className="core" r={8} />
            </g>
          </svg>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} ref={(el) => { if (el) items.current[i] = el; }}>
                <span className="num">
                  {String(i + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="out">Output · {s.output}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
