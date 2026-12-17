'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef } from 'react';
import { ArrowIcon } from '@/components/ui/icons';
import { stagger } from '@/components/ui/stagger';
import { projects } from '@/lib/content';
import { finePointer, motionDisabled } from '@/lib/motion/env';
import { clamp, fixed } from '@/lib/motion/math';
import { useFrame } from '@/lib/motion/useFrame';

const pad = (n: number) => String(n).padStart(2, '0');
const childCards = (track: HTMLOListElement | null) => Array.from(track?.children ?? []) as HTMLElement[];

/**
 * Selected work as a sideways reel: native horizontal scrolling with snap, mouse drag, arrows and keys.
 * The card nearest the focus line is sharp, the rest dim slightly (the skill's reel pattern, without pinning).
 */
export default function Work() {
  const reel = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const counter = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const dirty = useRef(true);
  const moved = useRef(0);

  const step = useCallback(() => {
    const first = childCards(track.current)[0];
    const gap = track.current ? parseFloat(getComputedStyle(track.current).columnGap) || 20 : 20;
    return first ? first.getBoundingClientRect().width + gap : 0;
  }, []);
  const scrollByCards = (dir: 1 | -1) => reel.current?.scrollBy({ left: dir * step(), behavior: motionDisabled() ? 'instant' : 'smooth' });

  const update = useCallback(() => {
    const r = reel.current, t = track.current;
    if (!r || !t) return;
    const list = childCards(t);
    const max = r.scrollWidth - r.clientWidth;
    const k = max > 0 ? r.scrollLeft / max : 0;
    const box = r.getBoundingClientRect();
    const edge = parseFloat(getComputedStyle(t).paddingLeft) || 0;
    const width = list[0]?.offsetWidth ?? 0;
    const focusX = box.left + edge + width / 2 + k * Math.max(0, box.width - 2 * edge - width);
    const animate = !motionDisabled();
    let best = Infinity, nearest = 0;
    list.forEach((card, i) => {
      const c = card.getBoundingClientRect();
      const off = (c.left + c.width / 2 - focusX) / box.width;
      if (Math.abs(off) < best) {
        best = Math.abs(off);
        nearest = i;
      }
      if (animate) {
        const a = clamp(Math.abs(off) * 1.4);
        card.style.opacity = fixed(1 - a * 0.45, 3);
        card.style.transform = `scale(${fixed(1 - a * 0.05, 4)})`;
      }
    });
    if (counter.current) counter.current.textContent = pad(nearest + 1);
    if (bar.current) bar.current.style.transform = `scaleX(${fixed(k, 4)})`;
    if (prev.current) prev.current.disabled = r.scrollLeft < 4;
    if (next.current) next.current.disabled = r.scrollLeft > max - 4;
  }, []);

  useEffect(() => {
    const r = reel.current;
    if (!r) return;
    const ac = new AbortController();
    const opts = { signal: ac.signal };
    const markDirty = () => {
      dirty.current = true;
      if (motionDisabled()) update();
    };
    r.addEventListener('scroll', markDirty, { passive: true, signal: ac.signal });
    window.addEventListener('resize', markDirty, opts);
    if (finePointer()) {
      let down = false, startX = 0, startLeft = 0;
      r.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse') return;
        down = true;
        moved.current = 0;
        startX = e.clientX;
        startLeft = r.scrollLeft;
      }, opts);
      window.addEventListener('pointermove', (e) => {
        if (!down) return;
        const dx = e.clientX - startX;
        moved.current = Math.max(moved.current, Math.abs(dx));
        if (moved.current > 4) {
          r.classList.add('drag');
          r.scrollLeft = startLeft - dx;
        }
      }, opts);
      window.addEventListener('pointerup', () => {
        if (!down) return;
        down = false;
        if (!r.classList.contains('drag')) return;
        const s = step();
        r.classList.remove('drag');
        r.scrollTo({ left: Math.round(r.scrollLeft / s) * s, behavior: motionDisabled() ? 'instant' : 'smooth' });
      }, opts);
      // A drag should not also count as a click on the card underneath.
      r.addEventListener('click', (e) => {
        if (moved.current > 4) {
          e.preventDefault();
          e.stopPropagation();
          moved.current = 0;
        }
      }, { capture: true, signal: ac.signal });
    }
    update();
    return () => ac.abort();
  }, [step, update]);

  useFrame(() => {
    if (!dirty.current) return;
    dirty.current = false;
    update();
  });

  return (
    <section className="work" id="work" aria-labelledby="work-h">
      <div className="wrap head">
        <div>
          <p className="eyebrow" data-r="">
            Selected work
          </p>
          <h2 className="h2" id="work-h" data-r="" style={stagger(1)}>
            Products running in the <em>real</em> world.
          </h2>
        </div>
        <div>
          <p className="note" data-r="" style={stagger(2)}>
            Each one started as a real business problem. Six of the products we&apos;ve designed, built and shipped.
          </p>
          <div className="reel-ui" data-r="" style={stagger(3, { marginTop: 26 })}>
            <span className="count">
              <b className="cur" ref={counter}>
                01
              </b>{' '}
              / {pad(projects.length)}
            </span>
            <span className="bar" aria-hidden="true">
              <span ref={bar} />
            </span>
            <div className="arrows">
              <button className="prev" type="button" aria-label="Previous project" ref={prev} onClick={() => scrollByCards(-1)}>
                <ArrowIcon />
              </button>
              <button className="next" type="button" aria-label="Next project" ref={next} onClick={() => scrollByCards(1)}>
                <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div
        className="reel"
        ref={reel}
        tabIndex={0}
        role="region"
        aria-label="Selected work. Scroll sideways to see all projects."
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            scrollByCards(1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            scrollByCards(-1);
          }
        }}
      >
        <ol className="track" ref={track}>
          {projects.map((p) => (
            <li key={p.slug} className="card">
              <a href="#contact" data-like={p.name}>
                <div className={`cover shot ${p.shot.kind}`}>
                  <Image src={p.shot.src} width={p.shot.width} height={p.shot.height} alt={p.shot.alt} sizes={p.shot.kind === 'tall' ? '180px' : '(max-width: 860px) 84vw, 400px'} />
                </div>
                <div className="body">
                  <span className="cat">{p.category}</span>
                  <h3>{p.name}</h3>
                  <p className="line">{p.line}</p>
                  <p className="facts">{p.facts}</p>
                  <span className="go">
                    Build something similar <ArrowIcon />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div className="wrap">
        <p className="reel-hint">Swipe or drag to see all {projects.length === 6 ? 'six' : projects.length}.</p>
      </div>
    </section>
  );
}
