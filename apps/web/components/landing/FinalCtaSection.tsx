'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GlassCard } from '@/components/landing/glass-card'
import { CtaButtons } from '@/components/landing/cta-buttons'
import { glassPanelClass } from '@/lib/landing/tokens'
import { cn } from '@/lib/utils'

type Particle = {
  x: number
  y: number
  size: number
  speed: number
  opacity: number
}

export const FinalCtaSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const particles: Particle[] = Array.from({ length: 36 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 2.5 + 0.8,
      speed: Math.random() * 0.25 + 0.08,
      opacity: Math.random() * 0.35 + 0.08,
    }))

    let rafId = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const tick = () => {
      const w = window.innerWidth
      const h = window.innerHeight

      ctx.fillStyle = '#0a0a0a'
      ctx.fillRect(0, 0, w, h)

      for (const p of particles) {
        p.y -= p.speed
        if (p.y < -10) {
          p.y = h + 10
          p.x = Math.random() * w
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(250, 70, 22, ${p.opacity})`
        ctx.fill()
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="final-cta-heading"
      className="relative min-h-screen overflow-hidden border-t border-white/5 bg-[#0a0a0a]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" aria-hidden />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-24 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            glassPanelClass,
            'flex max-w-4xl flex-col items-center gap-8 px-8 py-14 text-center sm:px-14 sm:py-16',
          )}
        >
          <h2
            id="final-cta-heading"
            className="text-4xl font-semibold leading-[1.1] tracking-tight text-[#eeeeee] sm:text-5xl lg:text-6xl"
          >
            <span className="block">The future of entrepreneurship</span>
            <span className="mt-2 block text-[#b4b4b4]">already exists.</span>
          </h2>

          <p className="max-w-md text-lg leading-relaxed text-[#b4b4b4]">
            Start earning.
            <br />
            Build a reputation.
            <br />
            Own your income.
          </p>

          <CtaButtons
            primaryLabel="Start Earning"
            secondaryLabel="Create Your First Task"
          />

          <div className="mt-4 grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Tasks live', value: '2,847' },
              { label: 'Paid today', value: '$2.4M' },
              { label: 'Workers', value: '8,321' },
              { label: 'AI score', value: '98.4' },
            ].map((stat) => (
              <GlassCard key={stat.label} padding="sm">
                <p className="text-xs text-[#7b7b7b]">{stat.label}</p>
                <p className="mt-1 text-base font-semibold tabular-nums text-[#eeeeee]">
                  {stat.value}
                </p>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
