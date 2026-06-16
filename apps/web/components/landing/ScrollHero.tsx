'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GlassCard } from '@/components/landing/glass-card'
import { CtaButtons } from '@/components/landing/cta-buttons'
import { SectionLabel } from '@/components/landing/section-label'
import {
  FRAME_COUNT,
  getFramePath,
  HERO_COPY_STAGES,
  HERO_STATS,
} from '@/lib/landing/frame-config'
import { glassPanelClass, WHOP_TOKENS } from '@/lib/landing/tokens'
import { APP_NAME } from '@/lib/constants'
import { cn } from '@/lib/utils'

const drawCoverFit = (
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) => {
  const imgRatio = image.width / image.height
  const canvasRatio = width / height

  let drawWidth = width
  let drawHeight = height
  let offsetX = 0
  let offsetY = 0

  if (imgRatio > canvasRatio) {
    drawHeight = height
    drawWidth = height * imgRatio
    offsetX = (width - drawWidth) / 2
  } else {
    drawWidth = width
    drawHeight = width / imgRatio
    offsetY = (height - drawHeight) / 2
  }

  ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight)
}

export const ScrollHero = () => {
  const containerRef = useRef<HTMLElement>(null)
  const videoPanelRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<HTMLImageElement[]>([])
  const loadedCountRef = useRef(0)
  const progressRef = useRef(0)
  const currentFrameRef = useRef(-1)
  const panelSizeRef = useRef({ width: 0, height: 0 })
  const [framesLoaded, setFramesLoaded] = useState(false)

  useEffect(() => {
    const frames: HTMLImageElement[] = []

    const handleLoad = () => {
      loadedCountRef.current += 1
      if (loadedCountRef.current >= FRAME_COUNT) {
        setFramesLoaded(true)
      }
    }

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image()
      img.src = getFramePath(i)
      img.onload = handleLoad
      img.onerror = handleLoad
      frames.push(img)
    }

    framesRef.current = frames
  }, [])

  useEffect(() => {
    if (framesLoaded) currentFrameRef.current = -1
  }, [framesLoaded])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    const videoPanel = videoPanelRef.current
    if (!canvas || !container || !videoPanel) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let rafId = 0

    const resize = () => {
      const rect = videoPanel.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.floor(rect.width))
      const h = Math.max(1, Math.floor(rect.height))

      panelSizeRef.current = { width: w, height: h }
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      currentFrameRef.current = -1
    }

    resize()

    const observer = new ResizeObserver(resize)
    observer.observe(videoPanel)

    const tick = () => {
      const rect = container.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const scrollable = rect.height - viewportHeight

      let progress = 0
      if (scrollable > 0) {
        progress = Math.min(1, Math.max(0, -rect.top / scrollable))
      }
      progressRef.current = progress

      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(progress * (FRAME_COUNT - 1))),
      )

      const { width: w, height: h } = panelSizeRef.current

      if (frameIndex !== currentFrameRef.current && w > 0 && h > 0) {
        currentFrameRef.current = frameIndex
        const frame = framesRef.current[frameIndex]

        ctx.fillStyle = WHOP_TOKENS.bgPrimary
        ctx.fillRect(0, 0, w, h)

        if (frame?.complete && frame.naturalWidth > 0) {
          drawCoverFit(ctx, frame, w, h)
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [framesLoaded])

  return (
    <section
      ref={containerRef}
      aria-label={`${APP_NAME} hero`}
      className="relative bg-[#0a0a0a]"
      style={{ height: '350vh' }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0a0a0a]">
        <div className="mx-auto grid h-full max-w-[1400px] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12 lg:py-0">
            <div className={cn(glassPanelClass, 'flex flex-col gap-8 p-6 sm:p-8 lg:gap-10 lg:p-10')}>
              <HeroCopy progressRef={progressRef} />

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {HERO_STATS.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + i * 0.07, duration: 0.5 }}
                  >
                    <GlassCard padding="sm" className="border-white/8 bg-white/[0.03]">
                      <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#7b7b7b] sm:text-[11px]">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-base font-semibold tabular-nums tracking-tight text-[#FA4616] sm:text-lg">
                        {stat.value}
                      </p>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>

              <CtaButtons className="pt-1" />
            </div>
          </div>

          <div className="relative flex items-center justify-center px-4 pb-8 pt-4 lg:px-8 lg:pb-0 lg:pt-0 lg:pr-10">
            <div
              ref={videoPanelRef}
              className="relative h-[38vh] w-full overflow-hidden rounded-2xl border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.65)] sm:h-[44vh] lg:h-[78vh] lg:max-h-[820px]"
            >
              <canvas ref={canvasRef} className="absolute inset-0 size-full" aria-hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

type HeroCopyProps = {
  progressRef: React.RefObject<number>
}

const HeroCopy = ({ progressRef }: HeroCopyProps) => {
  const [, setTick] = useState(0)

  useEffect(() => {
    let rafId = 0
    let last = -1

    const loop = () => {
      const p = Math.floor(progressRef.current * 1000)
      if (p !== last) {
        last = p
        setTick(p)
      }
      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [progressRef])

  const progress = progressRef.current
  const stage =
    HERO_COPY_STAGES.find((s) => progress >= s.start && progress < s.end) ??
    HERO_COPY_STAGES[0]
  const isIntro = 'pillars' in stage

  return (
    <div className="flex flex-col gap-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.headline}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-5 text-left"
        >
          {'label' in stage && stage.label && <SectionLabel>{stage.label}</SectionLabel>}

          <h1
            className={cn(
              'max-w-xl font-semibold tracking-[-0.03em] text-[#eeeeee]',
              isIntro
                ? 'text-[2rem] leading-[1.06] sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]'
                : 'text-2xl leading-[1.12] sm:text-3xl lg:text-4xl',
            )}
          >
            {stage.headline}
          </h1>

          {'pillars' in stage && stage.pillars && (
            <ul className="flex w-full max-w-md flex-col gap-2.5" aria-label="How TaskForge works">
              {stage.pillars.map((line, i) => (
                <motion.li
                  key={line}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.07, duration: 0.4 }}
                  className="flex items-center gap-3 rounded-xl border border-white/6 bg-white/[0.02] px-3.5 py-2.5 backdrop-blur-sm"
                >
                  <span
                    className="size-1.5 shrink-0 rounded-full bg-[#FA4616] shadow-[0_0_10px_rgba(250,70,22,0.65)]"
                    aria-hidden
                  />
                  <span className="text-sm leading-snug text-[#b4b4b4] sm:text-[15px]">{line}</span>
                </motion.li>
              ))}
            </ul>
          )}

          {'hint' in stage && stage.hint && (
            <p className="max-w-md text-sm leading-relaxed text-[#7b7b7b] sm:text-base">
              {stage.hint}
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      <ScrollChapterDots progress={progress} />
    </div>
  )
}

const ScrollChapterDots = ({ progress }: { progress: number }) => (
  <div className="flex items-center gap-2" aria-hidden>
    {HERO_COPY_STAGES.map((chapter) => {
      const active = progress >= chapter.start && progress < chapter.end
      const passed = progress >= chapter.end

      return (
        <span
          key={chapter.headline}
          className={cn(
            'h-1 rounded-full transition-all duration-300',
            active
              ? 'w-8 bg-[#FA4616]'
              : passed
                ? 'w-3 bg-[#FA4616]/40'
                : 'w-3 bg-white/10',
          )}
        />
      )
    })}
  </div>
)
