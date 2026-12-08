import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { capabilities, engagements, ctaStrip } from '@/lib/content'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Services',
  description:
    'Web applications, mobile apps, AI integration, backend and API development, data pipelines and systems design — built by a senior team, with what each engagement actually delivers.',
  path: '/services',
})

function ServiceBlock({ item, index }) {
  return (
    <article
      id={item.slug}
      className="glass glass-sheen rounded-3xl p-6 sm:p-10 scroll-mt-28"
    >
      <div className="grid lg:grid-cols-[1fr_300px] gap-8 lg:gap-14">
        <div className="min-w-0">
          <span className="text-xs font-mono text-muted/60 mb-3 block">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h2 className="text-2xl lg:text-3xl font-semibold tracking-[-0.025em] mb-2">
            {item.title}
          </h2>
          <p className="text-[15px] font-medium brand-text mb-5">{item.tagline}</p>
          <p className="text-muted leading-[1.8] mb-7 max-w-[560px]">{item.description}</p>

          <h3 className="text-xs font-mono uppercase tracking-wider text-muted/70 mb-4">
            What you get
          </h3>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5 mb-7">
            {item.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-sm text-fg-soft">
                <Check size={14} strokeWidth={2.5} className="mt-1 shrink-0 text-brand-2" />
                {d}
              </li>
            ))}
          </ul>

          <p className="text-xs font-mono text-muted/70 pt-5 border-t border-line">{item.tech}</p>
        </div>

        <div className="w-full min-w-0">
          <div className="rounded-2xl overflow-hidden bg-[#140033] border border-white/10">
            <div className="flex items-center gap-1.5 px-3.5 py-3 border-b border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#FF5F57]/70" />
              <span className="w-2 h-2 rounded-full bg-[#FEBC2E]/70" />
              <span className="w-2 h-2 rounded-full bg-[#28C840]/70" />
            </div>
            <pre className="p-4 text-[11px] font-mono text-[#C9A6FF] leading-[1.7] overflow-x-auto whitespace-pre no-scrollbar">
              {item.snippet}
            </pre>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function ServicesPage() {
  return (
    <div className="pt-[120px] sm:pt-[140px]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-brand-2 mb-4">
          Capabilities
        </p>
        <h1
          className="font-semibold tracking-[-0.04em] leading-[1.04] max-w-[720px] mb-5"
          style={{ fontSize: 'clamp(36px, 5.5vw, 76px)' }}
        >
          What we build.
        </h1>
        <p className="text-muted leading-relaxed max-w-[540px] text-base sm:text-lg">
          We don&apos;t do everything. We do these six things well, for clients who want them done
          correctly the first time.
        </p>

        <nav className="flex flex-wrap gap-2 mt-8" aria-label="Jump to a service">
          {capabilities.items.map((item) => (
            <a
              key={item.slug}
              href={`#${item.slug}`}
              className="glass rounded-full px-4 py-2 text-[13px] text-muted hover:text-fg transition-colors"
            >
              {item.title}
            </a>
          ))}
        </nav>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4 sm:gap-5">
        {capabilities.items.map((item, i) => (
          <ServiceBlock key={item.slug} item={item} index={i} />
        ))}
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.035em] mb-3">
          {engagements.heading}
        </h2>
        <p className="text-muted mb-10">{engagements.sub}</p>
        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {engagements.items.map((item) => (
            <div key={item.name} className="glass glass-sheen rounded-3xl p-6 sm:p-8 flex flex-col">
              <h3 className="text-xl font-semibold tracking-[-0.02em] mb-2">{item.name}</h3>
              <p className="text-[13px] text-muted/80 mb-5">{item.best}</p>
              <p className="text-sm text-muted leading-[1.75] mb-6">{item.body}</p>
              <p className="text-xs font-mono text-brand-2 mt-auto pt-5 border-t border-line">
                {item.meta}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28">
        <div className="glass glass-sheen rounded-[32px] px-6 sm:px-12 py-12 sm:py-16 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div className="max-w-[460px]">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] mb-3">
              Not sure what you need?
            </h2>
            <p className="text-muted leading-relaxed">
              Tell us about the problem. We&apos;ll figure out the right approach together — and
              say so if the answer is that you don&apos;t need us yet.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 brand-gradient text-white px-7 py-4 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity shrink-0"
          >
            {ctaStrip.cta}
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}
