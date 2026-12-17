import Lenis from 'lenis';

export type FrameCallback = (time: number, viewportHeight: number) => void;

// One requestAnimationFrame loop for the whole page. Lenis advances first, then every subscriber
// reads its own position and writes styles directly. Nothing goes through React state while scrolling.
const subscribers = new Set<FrameCallback>();
let raf = 0;
let lenis: Lenis | null = null;
let starts = 0;

function loop(time: number) {
  lenis?.raf(time);
  const vh = window.innerHeight;
  subscribers.forEach((fn) => fn(time, vh));
  raf = requestAnimationFrame(loop);
}

/** Starts the loop (and Lenis when smooth). Safe to call more than once; returns a stop function. */
export function startEngine({ smooth }: { smooth: boolean }): () => void {
  starts += 1;
  if (starts === 1) {
    if (smooth) lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
    raf = requestAnimationFrame(loop);
  }
  return () => {
    starts -= 1;
    if (starts === 0) {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
    }
  };
}

/** Runs fn on every frame until the returned function is called. */
export function onFrame(fn: FrameCallback): () => void {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

/** In-page links glide through Lenis. Returns false when smooth scrolling is off, so the browser handles the jump. */
export function glideTo(target: HTMLElement, offset = -72): boolean {
  if (!lenis) return false;
  lenis.scrollTo(target, { offset, duration: 1.4 });
  return true;
}
