'use client'

import { useEffect, useRef, useState } from 'react'
import type { ActConfig } from '@/lib/landing/constants'
import { renderFrameToCanvas } from '@/lib/landing/canvas-scenes'
import { extractVideoFrames, getFrameIndex } from '@/lib/landing/extract-video-frames'
import { OverlayStages } from '@/components/landing/overlay-stages'
import { cn } from '@/lib/utils'

type ScrollScrubSectionProps = {
  config: ActConfig
  heroImageSrc?: string
  className?: string
}

export const ScrollScrubSection = ({
  config,
  heroImageSrc,
  className,
}: ScrollScrubSectionProps) => {
  const containerRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progressRef = useRef(0)
  const framesRef = useRef<ImageBitmap[]>([])
  const heroImageRef = useRef<HTMLImageElement | null>(null)
  const [progress, setProgress] = useState(0)
  const [framesReady, setFramesReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    const loadAssets = async () => {
      if (heroImageSrc) {
        const img = new Image()
        img.src = heroImageSrc
        await new Promise<void>((resolve) => {
          img.onload = () => resolve()
          img.onerror = () => resolve()
        })
        if (!cancelled) heroImageRef.current = img
      }

      const frameSet = await extractVideoFrames(config.videoSrc, 48)
      if (!cancelled && frameSet) {
        framesRef.current = frameSet.frames
        setFramesReady(true)
      }
    }

    loadAssets()
    return () => { cancelled = true }
  }, [config.videoSrc, heroImageSrc])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let rafId = 0
    let lastProgress = -1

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
      const rect = container.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const scrollable = rect.height - viewportHeight

      let nextProgress = 0
      if (scrollable > 0) {
        nextProgress = Math.min(1, Math.max(0, -rect.top / scrollable))
      }

      progressRef.current = nextProgress

      if (Math.abs(nextProgress - lastProgress) > 0.001 || framesReady) {
        lastProgress = nextProgress
        setProgress(nextProgress)

        const w = window.innerWidth
        const h = window.innerHeight
        const frameIdx = getFrameIndex(nextProgress, framesRef.current.length || 48)
        const frame = framesRef.current[frameIdx]

        renderFrameToCanvas(
          ctx,
          w,
          h,
          frame,
          config.fallbackScene,
          nextProgress,
          heroImageRef.current,
        )
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [config.fallbackScene, framesReady])

  return (
    <section
      ref={containerRef}
      id={config.id}
      aria-label={`Act ${config.actNumber}: ${config.title}`}
      className={cn('relative', className)}
      style={{ height: `${config.scrollHeightVh}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 size-full"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111111]/60 via-transparent to-[#111111]/80"
          aria-hidden
        />
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-16 pt-24 sm:px-10 lg:px-16 lg:pb-24">
          <OverlayStages stages={config.overlayStages} progress={progress} />
        </div>
      </div>
    </section>
  )
}
