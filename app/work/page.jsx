import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { work } from '@/lib/content'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Work',
  description:
    'Projects Codeneuron has designed and built: Red Express, Majestic Press, Embifi and GMP. Web, mobile and backend platforms built end to end.',
  path: '/work',
})

function WorkCard({ item }) {
  return (
    <article className="glass glass-sheen flex flex-col lg:flex-row rounded-3xl overflow-hidden">
      <div
        className="h-40 sm:h-52 lg:h-auto lg:w-72 shrink-0 flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: item.accent }}
        aria-hidden="true"
      >
        <span
          className="font-semibold tracking-[-0.04em] select-none text-center leading-[0.95] px-5"
          style={{ fontSize: 'clamp(34px, 4vw, 54px)', color: 'rgba(255,255,255,0.09)' }}
        >
          {item.name}
        </span>
      </div>
      <div className="flex-1 min-w-0 p-6 sm:p-9 lg:p-10">
        <div className="flex flex-wrap gap-2 mb-5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-line text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold tracking-[-0.025em] mb-3">
          {item.name}
        </h2>
        <p className="text-[15px] font-medium brand-text mb-3">{item.outcome}</p>
        <p className="text-muted leading-[1.8]">{item.description}</p>
      </div>
    </article>
  )
}

export default function WorkPage() {
  return (
    <div className="pt-[120px] sm:pt-[140px]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-brand-2 mb-4">Portfolio</p>
        <h1
          className="font-semibold tracking-[-0.04em] leading-[1.04] max-w-[680px] mb-5"
          style={{ fontSize: 'clamp(36px, 5.5vw, 76px)' }}
        >
          Things we&apos;ve built.
        </h1>
        <p className="text-muted leading-relaxed max-w-[520px] text-base sm:text-lg">
          A sample of what we&apos;ve shipped. Every project started with a messy brief and ended
          with something that actually runs.
        </p>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4 sm:gap-5">
        {work.items.map((item) => (
          <WorkCard key={item.name} item={item} />
        ))}
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28">
        <div className="glass glass-sheen rounded-[32px] px-6 sm:px-12 py-12 sm:py-16 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] mb-2">
              Want to add your project to this list?
            </h2>
            <p className="text-muted">We&apos;re selective. That&apos;s the point.</p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 brand-gradient text-white px-7 py-4 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity shrink-0"
          >
            Start a project
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}
