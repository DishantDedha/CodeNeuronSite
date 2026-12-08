'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { engagements } from '@/lib/content'
import { ease } from '@/lib/motion'
import SectionHeading from '@/components/primitives/SectionHeading'

function EngagementCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease }}
      className="glass glass-sheen rounded-3xl p-6 sm:p-8 flex flex-col"
    >
      <h3 className="text-xl font-semibold tracking-[-0.02em] mb-2">{item.name}</h3>
      <p className="text-[13px] text-muted/80 mb-5">{item.best}</p>
      <p className="text-sm text-muted leading-[1.75] mb-6">{item.body}</p>
      <p className="text-xs font-mono text-brand-2 mt-auto pt-5 border-t border-line">
        {item.meta}
      </p>
    </motion.div>
  )
}

export default function Engagements() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Engagement models"
          title={engagements.heading}
          sub={engagements.sub}
        />
        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {engagements.items.map((item, i) => (
            <EngagementCard key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
