/** Small helpers for scroll-driven motion. Every beat is written as a window of progress (0 to 1). */
export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
/** Where v sits between a and b, clamped to 0..1. */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
/** Fixed decimals for style strings, so values only change when they visibly change. */
export const fixed = (n: number, d = 2) => n.toFixed(d);
