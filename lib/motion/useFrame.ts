'use client';

import { useEffect, useRef } from 'react';
import { onFrame, type FrameCallback } from './engine';
import { motionDisabled } from './env';

/** Subscribes a callback to the shared animation loop while the component is mounted (not when motion is off). */
export function useFrame(callback: FrameCallback) {
  const ref = useRef(callback);
  useEffect(() => {
    ref.current = callback;
  });
  useEffect(() => {
    if (motionDisabled()) return;
    return onFrame((t, vh) => ref.current(t, vh));
  }, []);
}
