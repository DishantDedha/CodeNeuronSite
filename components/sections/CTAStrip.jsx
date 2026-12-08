'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Phone, MessageCircle } from 'lucide-react'
import { ctaStrip, channels } from '@/lib/content'
import { ease } from '@/lib/motion'

export default function CTAStrip() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="glass glass-sheen rounded-[32px] px-6 sm:px-12 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10"
        >
          <div className="max-w-[520px]">
            <h2
              className="font-semibold tracking-[-0.035em] leading-[1.06] mb-4"
              style={{ fontSize: 'clamp(30px, 4vw, 54px)' }}
            >
              {ctaStrip.question}
            </h2>
            <p className="text-muted leading-relaxed">{ctaStrip.sub}</p>
          </div>

          <div className="flex flex-col gap-4 shrink-0 w-full lg:w-auto">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 brand-gradient text-white px-7 py-4 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
            >
              {ctaStrip.cta}
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-6 lg:flex-col lg:gap-2.5">
              {channels.phones.map((p) => (
                <div key={p.tel} className="flex items-center gap-3">
                  <a
                    href={`tel:${p.tel}`}
                    className="inline-flex items-center gap-2 text-sm font-mono text-fg hover:text-brand transition-colors"
                  >
                    <Phone size={13} strokeWidth={1.75} className="text-muted" />
                    {p.display}
                  </a>
                  <a
                    href={`https://wa.me/${p.wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-brand transition-colors"
                    aria-label={`WhatsApp ${p.display}`}
                  >
                    <MessageCircle size={13} strokeWidth={1.75} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
