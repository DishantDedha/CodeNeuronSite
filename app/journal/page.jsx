import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Journal',
  description:
    'Writing from the Codeneuron team on system design, AI integration patterns and lessons from production.',
  path: '/journal',
})

export default function JournalPage() {
  return (
    <div className="pt-[120px] sm:pt-[140px]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-24 sm:pb-32">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-brand-2 mb-4">Journal</p>
        <h1
          className="font-semibold tracking-[-0.04em] leading-[1.04] max-w-[620px] mb-5"
          style={{ fontSize: 'clamp(36px, 5.5vw, 76px)' }}
        >
          Writing is coming.
        </h1>
        <p className="text-muted leading-relaxed max-w-[460px] mb-10 text-base sm:text-lg">
          We&apos;re working on a few pieces about system design, AI integration patterns, and hard
          lessons from production. No newsletters. No fluff. Check back soon.
        </p>
        <Link
          href="/contact"
          className="group glass inline-flex items-center justify-center gap-2 w-full sm:w-auto text-sm font-medium px-6 py-3.5 rounded-xl hover:bg-fg/[0.04] dark:hover:bg-white/[0.08] transition-colors"
        >
          Get notified when we publish
          <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
