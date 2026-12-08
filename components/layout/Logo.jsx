import Image from 'next/image'
import { cn } from '@/lib/utils'

/*
 * Two renditions of the same wordmark: the supplied artwork for light mode, and
 * a variant with the near-black ink lifted to off-white for dark mode. Both are
 * always in the DOM and swapped with CSS so the correct one paints on the first
 * frame — next-themes only resolves the theme after hydration, so a JS swap
 * would flash the wrong logo.
 */
export default function Logo({ className = '', width = 164, priority = false }) {
  const height = Math.round((width * 106) / 700)

  return (
    <span className={cn('inline-block shrink-0 leading-none', className)} style={{ width, height }}>
      <Image
        src="/logo.png"
        alt="Codeneuron"
        width={width}
        height={height}
        priority={priority}
        className="block dark:hidden"
      />
      <Image
        src="/logo-dark.png"
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        priority={priority}
        className="hidden dark:block"
      />
    </span>
  )
}

/* The infinity mark on its own, for tight spaces where the wordmark won't read. */
export function LogoMark({ className = '', size = 34 }) {
  return (
    <Image
      src="/mark.png"
      width={size}
      height={Math.round((size * 139) / 256)}
      alt=""
      aria-hidden="true"
      className={cn('block', className)}
    />
  )
}
