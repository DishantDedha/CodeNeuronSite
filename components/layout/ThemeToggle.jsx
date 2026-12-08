'use client'

import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'

/*
 * Both icons are always rendered and swapped by the `dark` class on <html>,
 * which next-themes sets before paint. That keeps the server and client markup
 * identical — no mounted flag, no hydration mismatch, no icon pop-in.
 */
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-muted hover:text-fg hover:bg-fg/[0.06] dark:hover:bg-white/[0.08] transition-colors"
      aria-label="Toggle colour theme"
      title="Toggle colour theme"
    >
      <Moon size={16} strokeWidth={1.75} className="block dark:hidden" aria-hidden="true" />
      <Sun size={16} strokeWidth={1.75} className="hidden dark:block" aria-hidden="true" />
    </button>
  )
}
