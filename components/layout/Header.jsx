'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { nav, channels } from '@/lib/content'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Close on Escape so the panel isn't a keyboard trap.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 pt-3 sm:pt-4">
        <div
          className={cn(
            'max-w-[1240px] mx-auto rounded-2xl transition-all duration-300',
            scrolled
              ? 'glass glass-sheen px-3 sm:px-4 h-[62px]'
              : 'border border-transparent px-3 sm:px-4 h-[66px]'
          )}
        >
          <div className="relative h-full flex items-center justify-between gap-3">
            <Link href="/" aria-label="Codeneuron home" className="flex items-center">
              <Logo width={150} priority />
            </Link>

            <nav
              className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2"
              aria-label="Main"
            >
              {nav.links.map((link) => {
                const active = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative px-3.5 py-2 text-sm rounded-lg transition-colors',
                      active ? 'text-fg' : 'text-muted hover:text-fg'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg bg-fg/[0.06] dark:bg-white/[0.08]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-1.5">
              <a
                href={`tel:${channels.phones[0].tel}`}
                className="hidden lg:inline-flex items-center gap-2 px-3 py-2 text-sm text-muted hover:text-fg transition-colors"
              >
                <Phone size={14} strokeWidth={1.75} />
                {channels.phones[0].display}
              </a>

              <ThemeToggle />

              <Link
                href={nav.cta.href}
                className="group hidden md:inline-flex items-center gap-1.5 brand-gradient text-white text-sm font-medium pl-4 pr-3.5 py-2.5 rounded-xl ml-1 hover:opacity-90 transition-opacity"
              >
                {nav.cta.label}
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>

              <button
                onClick={() => setMenuOpen(true)}
                className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-1.5 text-fg"
                aria-label="Open menu"
                aria-expanded={menuOpen}
              >
                <span className="block w-5" aria-hidden="true">
                  <span className="block w-5 h-px bg-current mb-[6px]" />
                  <span className="block w-5 h-px bg-current mb-[6px]" />
                  <span className="block w-3 h-px bg-current" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-[#140033]/40 backdrop-blur-sm md:hidden"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[min(320px,88vw)] glass glass-strong flex flex-col md:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div className="flex items-center justify-between px-5 h-[66px] border-b border-line">
                <Logo width={132} />
                <button
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-muted hover:text-fg transition-colors"
                  aria-label="Close menu"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M1 1l12 12M13 1L1 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <nav className="flex flex-col px-5 pt-6 gap-0.5 flex-1" aria-label="Mobile">
                {nav.links.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.08 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-3.5 text-lg font-medium text-fg hover:text-brand transition-colors border-b border-line"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="px-5 pb-7 flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  {channels.phones.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg transition-colors"
                    >
                      <Phone size={13} strokeWidth={1.75} />
                      {p.display}
                    </a>
                  ))}
                </div>
                <Link
                  href={nav.cta.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center w-full py-3.5 brand-gradient text-white rounded-xl text-sm font-medium"
                >
                  {nav.cta.label}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
