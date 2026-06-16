'use client'

import { useEffect, useRef } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

type AnimatedCounterProps = {
  value: number
  duration?: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
  size?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'
}

export const AnimatedCounter = ({
  value,
  duration = 1.2,
  decimals = 0,
  prefix = '',
  suffix = '',
  className,
  size = '5',
}: AnimatedCounterProps) => {
  const spring = useSpring(0, { duration: duration * 1000, bounce: 0 })
  const display = useTransform(spring, (latest) =>
    `${prefix}${latest.toFixed(decimals)}${suffix}`,
  )
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    spring.set(value)
  }, [spring, value])

  useEffect(() => {
    const unsubscribe = display.on('change', (latest) => {
      if (ref.current) ref.current.textContent = latest
    })
    return unsubscribe
  }, [display])

  const sizeClass: Record<string, string> = {
    '1': 'text-xs',
    '2': 'text-sm',
    '3': 'text-base',
    '4': 'text-lg',
    '5': 'text-xl',
    '6': 'text-2xl',
    '7': 'text-3xl',
    '8': 'text-4xl',
    '9': 'text-5xl',
  }

  return (
    <span
      ref={ref}
      className={cn('font-bold tabular-nums text-white', sizeClass[size], className)}
      aria-live="polite"
    >
      {prefix}{value.toFixed(decimals)}{suffix}
    </span>
  )
}
