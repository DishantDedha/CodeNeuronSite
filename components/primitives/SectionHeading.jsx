'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ease } from '@/lib/motion'

/* Shared section header so every band on the site opens the same way. */
export default function SectionHeading({ eyebrow, title, sub, action, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease }}
      className={`mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-5 ${className}`}
    >
      <div className="max-w-[640px]">
        {eyebrow && (
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-brand-2 mb-4">
            {eyebrow}
          </p>
        )}
        <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold tracking-[-0.035em] leading-[1.05]">
          {title}
        </h2>
        {sub && <p className="mt-4 text-muted leading-relaxed">{sub}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  )
}
