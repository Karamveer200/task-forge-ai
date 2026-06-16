'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowDown, Building2, Lock, Wallet } from 'lucide-react'
import { GlassCard } from '@/components/landing/glass-card'
import { SectionLabel } from '@/components/landing/section-label'

const FLOW_STEPS = [
  { icon: Building2, label: 'Business Wallet', amount: '$500.00' },
  { icon: Lock, label: 'Escrow', amount: '$500.00 USDC' },
  { icon: Wallet, label: 'Worker Wallet', amount: '$485.00' },
] as const

export const CryptoPaymentsSection = () => {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const flowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isInView || !flowRef.current) return

    const items = flowRef.current.querySelectorAll('[data-flow-step]')
    items.forEach((item, i) => {
      const el = item as HTMLElement
      el.style.transition = `opacity 0.6s ease ${i * 0.4}s, transform 0.6s ease ${i * 0.4}s`
      requestAnimationFrame(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      })
    })
  }, [isInView])

  return (
    <section
      ref={ref}
      aria-labelledby="crypto-heading"
      className="border-t border-white/5 bg-[#0a0a0a] px-4 py-24 sm:px-8 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <SectionLabel className="mb-5">Crypto payments</SectionLabel>
          <h2
            id="crypto-heading"
            className="text-3xl font-semibold tracking-tight text-[#eeeeee] sm:text-4xl lg:text-5xl"
          >
            Internet-native payouts.
          </h2>
        </motion.div>

        <div ref={flowRef} className="flex flex-col items-center gap-4">
          {FLOW_STEPS.map((step, i) => (
            <div key={step.label} className="flex w-full flex-col items-center gap-4">
              <div
                data-flow-step
                className="w-full max-w-sm opacity-0"
                style={{ transform: 'translateY(24px)' }}
              >
                <GlassCard padding="lg" className="w-full">
                  <div className="flex items-center gap-4">
                    <div className="flex size-12 items-center justify-center rounded-xl border border-[#FA4616]/25 bg-[#FA4616]/10">
                      <step.icon className="size-5 text-[#FA4616]" aria-hidden />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-[#7b7b7b]">{step.label}</p>
                      <p className="text-xl font-semibold tabular-nums text-[#eeeeee]">
                        {step.amount}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </div>

              {i < FLOW_STEPS.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.4 }}
                >
                  <ArrowDown className="size-5 text-[#FA4616]/60" aria-hidden />
                </motion.div>
              )}
            </div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.4 }}
          className="mt-8 text-center text-sm text-[#7b7b7b]"
        >
          USDC on Base · Escrowed on acceptance · Released on AI approval
        </motion.p>
      </div>
    </section>
  )
}
