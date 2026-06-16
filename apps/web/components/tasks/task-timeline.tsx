'use client'

import { motion } from 'framer-motion'
import { Text } from 'frosted-ui'
import {
  Banknote,
  Bot,
  CheckCircle2,
  Circle,
  FileCheck,
  Handshake,
  Sparkles,
} from 'lucide-react'
import type { TaskStatus } from '@taskforge/shared'
import { cn } from '@/lib/utils'

export type TimelineStep = {
  key: string
  label: string
  icon: React.ReactNode
  statuses: TaskStatus[]
}

const timelineSteps: TimelineStep[] = [
  {
    key: 'created',
    label: 'Created',
    icon: <Sparkles className="size-4" aria-hidden />,
    statuses: ['draft', 'open'],
  },
  {
    key: 'funded',
    label: 'Funded',
    icon: <Banknote className="size-4" aria-hidden />,
    statuses: ['funded'],
  },
  {
    key: 'accepted',
    label: 'Accepted',
    icon: <Handshake className="size-4" aria-hidden />,
    statuses: ['accepted'],
  },
  {
    key: 'submitted',
    label: 'Submitted',
    icon: <FileCheck className="size-4" aria-hidden />,
    statuses: ['submitted'],
  },
  {
    key: 'reviewed',
    label: 'AI Reviewed',
    icon: <Bot className="size-4" aria-hidden />,
    statuses: ['reviewed'],
  },
  {
    key: 'released',
    label: 'Payment Released',
    icon: <CheckCircle2 className="size-4" aria-hidden />,
    statuses: ['released'],
  },
]

const statusOrder: TaskStatus[] = [
  'draft',
  'open',
  'funded',
  'accepted',
  'submitted',
  'reviewed',
  'released',
]

type TaskTimelineProps = {
  status: TaskStatus
  className?: string
}

const getStepState = (currentStatus: TaskStatus, step: TimelineStep) => {
  const currentIndex = statusOrder.indexOf(currentStatus)
  const stepIndex = Math.max(
    ...step.statuses.map((s) => statusOrder.indexOf(s)),
  )
  if (currentStatus === 'disputed' || currentStatus === 'cancelled') {
    return stepIndex <= currentIndex ? 'completed' : 'upcoming'
  }
  if (stepIndex < currentIndex) return 'completed'
  if (step.statuses.includes(currentStatus)) return 'active'
  return 'upcoming'
}

export const TaskTimeline = ({ status, className }: TaskTimelineProps) => {
  return (
    <div className={cn('w-full', className)} role="list" aria-label="Task progress">
      <div className="relative flex flex-col gap-0 sm:flex-row sm:justify-between">
        {timelineSteps.map((step, index) => {
          const state = getStepState(status, step)
          const isLast = index === timelineSteps.length - 1

          return (
            <div
              key={step.key}
              role="listitem"
              className="relative flex flex-1 flex-row items-start gap-3 sm:flex-col sm:items-center sm:gap-2"
            >
              {!isLast && (
                <div
                  aria-hidden
                  className={cn(
                    'absolute left-[15px] top-8 hidden h-full w-px sm:left-1/2 sm:top-4 sm:block sm:h-px sm:w-full sm:-translate-x-1/2',
                    state === 'completed' ? 'bg-emerald-500/50' : 'bg-white/10',
                  )}
                />
              )}

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.08 }}
                className={cn(
                  'relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                  state === 'completed' && 'border-emerald-500 bg-emerald-500/20 text-emerald-400',
                  state === 'active' && 'border-indigo-500 bg-indigo-500/20 text-indigo-400 shadow-lg shadow-indigo-500/20',
                  state === 'upcoming' && 'border-white/10 bg-white/5 text-white/30',
                )}
              >
                {state === 'completed' ? (
                  <CheckCircle2 className="size-4" aria-hidden />
                ) : state === 'active' ? (
                  step.icon
                ) : (
                  <Circle className="size-3" aria-hidden />
                )}
              </motion.div>

              <div className="pb-6 sm:pb-0 sm:text-center">
                <Text
                  size="2"
                  weight={state === 'active' ? 'medium' : 'regular'}
                  className={cn(
                    state === 'upcoming' ? 'text-white/40' : 'text-white/90',
                  )}
                >
                  {step.label}
                </Text>
                {state === 'active' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-1 hidden sm:block"
                  >
                    <Text size="1" color="gray">In progress</Text>
                  </motion.div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
