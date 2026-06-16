'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GlassCard } from '@/components/landing/glass-card'
import { SectionLabel } from '@/components/landing/section-label'
import { MARKETPLACE_TASKS } from '@/lib/landing/frame-config'

const FEED_ITEMS = [...MARKETPLACE_TASKS, ...MARKETPLACE_TASKS]

export const LiveMarketplaceSection = () => {
  const ref = useRef<HTMLElement>(null)
  const feedRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!isInView || !feedRef.current) return

    let offset = 0
    let rafId = 0
    const itemHeight = 72

    const tick = () => {
      offset += 0.3
      const maxScroll = itemHeight * MARKETPLACE_TASKS.length
      if (offset >= maxScroll) offset = 0
      if (feedRef.current) {
        feedRef.current.style.transform = `translateY(-${offset}px)`
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isInView])

  return (
    <section
      ref={ref}
      aria-labelledby="marketplace-heading"
      className="border-t border-white/5 bg-[#0a0a0a] px-4 py-24 sm:px-8 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <SectionLabel className="mb-5">Live marketplace</SectionLabel>
          <h2
            id="marketplace-heading"
            className="text-3xl font-semibold tracking-tight text-[#eeeeee] sm:text-4xl lg:text-5xl"
          >
            Opportunities never stop moving.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto max-w-lg"
          style={{ height: '300px' }}
        >
          <GlassCard padding="md" className="relative size-full overflow-hidden">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 bg-gradient-to-b from-[#0a0a0a]/90 to-transparent"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 bg-gradient-to-t from-[#0a0a0a]/90 to-transparent"
              aria-hidden
            />

            <div ref={feedRef} className="flex flex-col gap-3 pt-2">
              {FEED_ITEMS.map((task, i) => (
                <div
                  key={`${task.title}-${i}`}
                  className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 backdrop-blur-sm"
                >
                  <div>
                    <p className="text-sm font-medium text-[#eeeeee]">{task.title}</p>
                    <p className="text-xs text-[#7b7b7b]">Open · Verified business</p>
                  </div>
                  <span className="text-lg font-semibold tabular-nums text-[#FA4616]">
                    {task.amount}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
