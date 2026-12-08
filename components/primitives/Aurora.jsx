/*
 * Ambient colour behind the glass. Three blurred brand-coloured blobs drifting
 * on a long loop — without something coloured underneath, frosted panels just
 * look grey. Fixed so it stays put while the page scrolls.
 */
export default function Aurora() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-bg" />

      <div
        className="aurora-blob absolute -top-[18%] -left-[10%] w-[52vw] h-[52vw] min-w-[340px] min-h-[340px] rounded-full opacity-[0.22] dark:opacity-[0.30]"
        style={{
          background: 'radial-gradient(circle, var(--brand-1) 0%, transparent 68%)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="aurora-blob absolute top-[22%] -right-[12%] w-[46vw] h-[46vw] min-w-[300px] min-h-[300px] rounded-full opacity-[0.20] dark:opacity-[0.28]"
        style={{
          background: 'radial-gradient(circle, var(--brand-3) 0%, transparent 68%)',
          filter: 'blur(90px)',
          animationDelay: '-9s',
        }}
      />
      <div
        className="aurora-blob absolute bottom-[-20%] left-[28%] w-[44vw] h-[44vw] min-w-[280px] min-h-[280px] rounded-full opacity-[0.16] dark:opacity-[0.24]"
        style={{
          background: 'radial-gradient(circle, var(--brand-2) 0%, transparent 68%)',
          filter: 'blur(100px)',
          animationDelay: '-17s',
        }}
      />

      <div className="absolute inset-0 grid-faint opacity-70" />
    </div>
  )
}
