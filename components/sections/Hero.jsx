'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { hero, channels } from '@/lib/content'
import { fadeUp, stagger } from '@/lib/motion'
import NodeNetwork from '@/components/primitives/NodeNetwork'

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] lg:min-h-screen flex items-center pt-[96px] pb-16 sm:pb-24">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="mb-7">
              <span className="inline-flex items-center gap-2 glass rounded-full pl-2.5 pr-3.5 py-1.5 text-xs text-muted">
                <span className="relative flex w-1.5 h-1.5">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-brand-3 opacity-70 animate-ping" />
                  <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-brand-3" />
                </span>
                {hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-[clamp(40px,10vw,60px)] lg:text-[clamp(56px,5.6vw,86px)] font-semibold leading-[1.02] tracking-[-0.04em] mb-6"
            >
              {hero.headline.map((line, i) => (
                <span key={line} className="block">
                  {i === hero.headline.length - 1 ? (
                    <span className="brand-text">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-base lg:text-[17px] text-muted leading-[1.75] mb-9 max-w-[480px]"
            >
              {hero.sub}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
              <Link
                href={hero.primaryCTA.href}
                className="group inline-flex items-center justify-center gap-2 brand-gradient text-white px-6 py-3.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
              >
                {hero.primaryCTA.label}
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href={hero.secondaryCTA.href}
                className="glass inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-medium text-fg hover:bg-fg/[0.04] dark:hover:bg-white/[0.08] transition-colors"
              >
                {hero.secondaryCTA.label}
              </Link>
              <a
                href={`tel:${channels.phones[0].tel}`}
                className="sm:hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm text-muted"
              >
                <Phone size={14} strokeWidth={1.75} />
                {channels.phones[0].display}
              </a>
            </motion.div>

            <motion.dl
              variants={fadeUp}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-12 sm:mt-16"
            >
              {hero.stats.map((stat) => (
                <div key={stat.label} className="glass rounded-2xl px-4 py-4">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-2xl font-semibold tracking-[-0.03em]">
                      {stat.value}
                    </span>
                    <span className="block text-[11px] leading-snug text-muted mt-1">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="hidden lg:block relative h-[520px]"
            aria-hidden="true"
          >
            <div className="glass glass-sheen rounded-[32px] absolute inset-0 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[340px] h-[340px] rounded-full border border-line" />
                <div className="absolute w-[220px] h-[220px] rounded-full border border-brand/20" />
              </div>
              <NodeNetwork className="absolute inset-0" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
