'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { process } from '@/lib/content'
import { ease } from '@/lib/motion'
import SectionHeading from '@/components/primitives/SectionHeading'

function ProcessStep({ step, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease }}
      className="glass glass-sheen rounded-3xl p-6 sm:p-8 relative overflow-hidden"
    >
      <span
        className="absolute -top-3 -right-1 font-mono font-semibold leading-none select-none text-fg/[0.045] dark:text-white/[0.05]"
        style={{ fontSize: 'clamp(72px, 9vw, 120px)' }}
        aria-hidden="true"
      >
        {step.num}
      </span>

      <div className="relative">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl brand-gradient text-white text-xs font-mono font-semibold mb-5">
          {step.num}
        </span>
        <h3 className="text-xl font-semibold tracking-[-0.02em] mb-3">{step.title}</h3>
        <p className="text-sm text-muted leading-[1.75]">{step.body}</p>
      </div>
    </motion.div>
  )
}

export default function Process() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Process" title={process.heading} sub={process.sub} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {process.steps.map((step, i) => (
            <ProcessStep key={step.num} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
