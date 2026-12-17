/** True when motion is off: reduced-motion preference or the page is embedded in an iframe (set by the boot script). */
export const motionDisabled = () => document.documentElement.classList.contains('static');

/** A mouse or trackpad: hover effects and drag are worth wiring up. */
export const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Data saver or very low memory: skip smooth scrolling. */
export const lowPower = () => {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return Boolean(nav.connection?.saveData || (nav.deviceMemory !== undefined && nav.deviceMemory <= 2));
};
