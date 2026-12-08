'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '@/lib/content'
import { ease } from '@/lib/motion'
import SectionHeading from '@/components/primitives/SectionHeading'

/*
 * Native <details> rather than a JS accordion: it is keyboard accessible for
 * free, works before hydration, and is searchable by the browser's find-in-page.
 */
export default function Faqs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="FAQ" title={faqs.heading} />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="glass glass-sheen rounded-3xl overflow-hidden max-w-[860px]"
        >
          {faqs.items.map((item) => (
            <details
              key={item.q}
              className="group border-b border-line last:border-b-0 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex items-start justify-between gap-6 px-6 sm:px-8 py-5 cursor-pointer list-none hover:bg-fg/[0.025] dark:hover:bg-white/[0.03] transition-colors">
                <h3 className="text-[15px] sm:text-base font-medium pr-2">{item.q}</h3>
                <Plus
                  size={17}
                  strokeWidth={1.75}
                  className="shrink-0 mt-0.5 text-muted transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-6 sm:px-8 pb-6 -mt-1 text-sm text-muted leading-[1.75] max-w-[640px]">
                {item.a}
              </p>
            </details>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
