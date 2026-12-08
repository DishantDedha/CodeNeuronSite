'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { manifesto } from '@/lib/content'
import { ease } from '@/lib/motion'

export default function Manifesto() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <section className="py-12 sm:py-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease }}
          className="relative rounded-[32px] overflow-hidden px-6 sm:px-12 lg:px-16 py-16 sm:py-24 bg-[#140033]"
        >
          <div
            className="absolute -top-1/3 -left-[10%] w-[60%] h-[160%] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(121,17,236,0.38) 0%, transparent 65%)',
              filter: 'blur(60px)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-1/2 right-[-5%] w-[50%] h-[160%] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(217,7,142,0.30) 0%, transparent 65%)',
              filter: 'blur(70px)',
            }}
            aria-hidden="true"
          />

          <blockquote className="relative">
            <p
              className="font-semibold text-[#F4F1FB] leading-[1.1] tracking-[-0.035em] whitespace-pre-line max-w-[820px]"
              style={{ fontSize: 'clamp(26px, 4.6vw, 62px)' }}
            >
              {manifesto.statement}
            </p>
            <footer className="mt-8">
              <cite className="not-italic text-xs font-mono text-[#A192C0]">
                {manifesto.attribution}
              </cite>
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  )
}
