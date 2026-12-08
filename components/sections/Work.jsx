'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { work } from '@/lib/content'
import { ease } from '@/lib/motion'
import SectionHeading from '@/components/primitives/SectionHeading'

function WorkCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.07, ease }}
    >
      <Link
        href="/work"
        className="glass glass-sheen group flex flex-col lg:flex-row rounded-3xl overflow-hidden hover:-translate-y-1 transition-transform duration-300"
      >
        <div
          className="h-40 sm:h-48 lg:h-auto lg:w-60 xl:w-72 shrink-0 flex items-center justify-center relative overflow-hidden"
          style={{ backgroundColor: item.accent }}
        >
          <span
            className="font-semibold tracking-[-0.04em] select-none text-center leading-[0.95] px-5"
            style={{ fontSize: 'clamp(34px, 4vw, 54px)', color: 'rgba(255,255,255,0.09)' }}
          >
            {item.name}
          </span>
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                'linear-gradient(135deg, rgba(121,17,236,0.30) 0%, rgba(217,7,142,0.18) 55%, transparent 80%)',
            }}
          />
        </div>

        <div className="flex-1 min-w-0 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="text-xl lg:text-2xl font-semibold tracking-[-0.025em]">
                {item.name}
              </h3>
              <ArrowUpRight
                size={18}
                className="text-muted group-hover:text-brand transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mt-1 shrink-0"
              />
            </div>
            <p className="text-sm font-medium brand-text mb-2.5">{item.outcome}</p>
            <p className="text-sm text-muted leading-[1.7]">{item.description}</p>
          </div>
          <div className="flex gap-2 mt-6 flex-wrap">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-line text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function Work() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title={work.heading}
          sub={work.sub}
          action={
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-brand transition-colors"
            >
              View all <ArrowUpRight size={14} />
            </Link>
          }
        />

        <div className="flex flex-col gap-4 sm:gap-5">
          {work.items.map((item, i) => (
            <WorkCard key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
