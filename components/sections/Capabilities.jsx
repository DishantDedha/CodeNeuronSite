'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { capabilities } from '@/lib/content'
import { ease } from '@/lib/motion'
import SectionHeading from '@/components/primitives/SectionHeading'

function CapabilityCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.05 * (index % 3), ease }}
      className="glass glass-sheen rounded-3xl p-6 sm:p-7 flex flex-col group hover:-translate-y-1 transition-transform duration-300"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="text-lg font-semibold tracking-[-0.02em]">{item.title}</h3>
        <span className="text-[11px] font-mono text-muted/60 pt-1.5">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <p className="text-sm font-medium brand-text mb-3">{item.tagline}</p>

      <p className="text-sm text-muted leading-[1.7] mb-5">{item.description}</p>

      <ul className="flex flex-col gap-2 mb-6">
        {item.deliverables.map((d) => (
          <li key={d} className="flex items-start gap-2.5 text-[13px] text-fg-soft">
            <Check size={13} strokeWidth={2.5} className="mt-1 shrink-0 text-brand-2" />
            {d}
          </li>
        ))}
      </ul>

      <p className="text-[11px] font-mono text-muted/70 leading-relaxed mt-auto pt-5 border-t border-line">
        {item.tech}
      </p>
    </motion.article>
  )
}

export default function Capabilities() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title={capabilities.heading}
          sub={capabilities.sub}
          action={
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-brand transition-colors"
            >
              All services <ArrowUpRight size={14} />
            </Link>
          }
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {capabilities.items.map((item, i) => (
            <CapabilityCard key={item.slug} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
