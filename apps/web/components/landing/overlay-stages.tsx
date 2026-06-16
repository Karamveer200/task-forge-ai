'use client'

import { useEffect, useRef, useState } from 'react'
import type { OverlayStage } from '@/lib/landing/constants'
import { cn } from '@/lib/utils'

type OverlayStagesProps = {
  stages: OverlayStage[]
  progress: number
  className?: string
}

const getStageOpacity = (progress: number, stage: OverlayStage) => {
  const mid = (stage.start + stage.end) / 2
  const range = (stage.end - stage.start) / 2
  const dist = Math.abs(progress - mid) / range
  return Math.max(0, 1 - dist)
}

export const OverlayStages = ({ stages, progress, className }: OverlayStagesProps) => {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const activeStage = stages.reduce<{ stage: OverlayStage, opacity: number } | null>((best, stage) => {
    const opacity = getStageOpacity(progress, stage)
    if (opacity <= 0) return best
    if (!best || opacity > best.opacity) return { stage, opacity }
    return best
  }, null)

  if (reducedMotion && activeStage) {
    const { stage } = activeStage
    return (
      <div className={cn('pointer-events-none flex max-w-2xl flex-col gap-4', className)}>
        {stage.label && (
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#30A46C]">
            {stage.label}
          </span>
        )}
        <h2 className="font-serif text-3xl font-normal leading-tight text-[#eeeeee] sm:text-4xl lg:text-5xl">
          {stage.headline}
        </h2>
        {stage.subheadline && (
          <p className="text-base leading-relaxed text-[#b4b4b4] sm:text-lg">
            {stage.subheadline}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className={cn('pointer-events-none relative min-h-[200px] max-w-2xl', className)}>
      {stages.map((stage, i) => {
        const opacity = getStageOpacity(progress, stage)
        const translateY = (1 - opacity) * 24
        return (
          <div
            key={`${stage.headline}-${i}`}
            className="absolute inset-0 flex flex-col justify-end gap-4 transition-none"
            style={{
              opacity,
              transform: `translateY(${translateY}px)`,
            }}
            aria-hidden={opacity < 0.1}
          >
            {stage.label && (
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#30A46C]">
                {stage.label}
              </span>
            )}
            <h2 className="font-serif text-3xl font-normal leading-tight text-[#eeeeee] sm:text-4xl lg:text-5xl">
              {stage.headline}
            </h2>
            {stage.subheadline && (
              <p className="text-base leading-relaxed text-[#b4b4b4] sm:text-lg">
                {stage.subheadline}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
