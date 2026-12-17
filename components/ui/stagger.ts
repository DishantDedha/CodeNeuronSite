import type { CSSProperties } from 'react';

/** Stagger index for reveal transitions (consumed as --i in styles/base.css). */
export const stagger = (i: number, extra?: CSSProperties): CSSProperties => ({ '--i': i, ...extra }) as CSSProperties;
