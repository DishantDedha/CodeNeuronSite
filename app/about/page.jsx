import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { about, hero, process } from '@/lib/content'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'About',
  description:
    'Codeneuron is a small, senior software team. How we work, what we believe, and why we cap the number of clients we take on.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <div className="pt-[120px] sm:pt-[140px]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-brand-2 mb-4">About</p>
        <h1
          className="font-semibold tracking-[-0.04em] leading-[1.04] whitespace-pre-line max-w-[720px] mb-5"
          style={{ fontSize: 'clamp(36px, 5.5vw, 76px)' }}
        >
          {about.heading}
        </h1>
        <p className="text-muted text-base sm:text-lg">{about.sub}</p>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {hero.stats.map((stat) => (
            <div key={stat.label} className="glass glass-sheen rounded-2xl px-5 py-5">
              <span className="block text-2xl sm:text-3xl font-semibold tracking-[-0.03em]">
                {stat.value}
              </span>
              <span className="block text-xs text-muted mt-1.5">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-20">
          <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-brand-2">Our story</h2>
          <div className="flex flex-col gap-6 max-w-[680px]">
            {about.story.map((para) => (
              <p key={para.slice(0, 32)} className="text-fg-soft leading-[1.85] text-base sm:text-[17px]">
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-brand-2 mb-10">
          What we believe
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {about.principles.map((p) => (
            <div key={p.title} className="glass glass-sheen rounded-3xl p-6 sm:p-7">
              <h3 className="text-base font-semibold tracking-[-0.015em] mb-2.5">{p.title}</h3>
              <p className="text-sm text-muted leading-[1.75]">{p.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-brand-2 mb-10">
          How a project runs
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {process.steps.map((step) => (
            <div key={step.num} className="glass glass-sheen rounded-3xl p-6">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl brand-gradient text-white text-xs font-mono font-semibold mb-5">
                {step.num}
              </span>
              <h3 className="text-lg font-semibold tracking-[-0.02em] mb-2.5">{step.title}</h3>
              <p className="text-sm text-muted leading-[1.75]">{step.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass glass-sheen rounded-[32px] px-6 sm:px-12 py-12 sm:py-16 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] mb-2">
              Sounds like a fit?
            </h2>
            <p className="text-muted">
              One call is usually enough to know either way.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 brand-gradient text-white px-7 py-4 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity shrink-0"
          >
            Start a conversation
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}
