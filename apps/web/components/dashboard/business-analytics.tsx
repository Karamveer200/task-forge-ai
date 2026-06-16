'use client'

import { Heading, Text } from 'frosted-ui'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { GlassPanel } from '@/components/ui/glass-panel'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import { cn } from '@/lib/utils'

type ChartPoint = {
  label: string
  value: number
}

type BusinessAnalyticsProps = {
  postedTasks: ChartPoint[]
  escrowVolume: ChartPoint[]
  aiScores: ChartPoint[]
  totalPosted?: number
  totalEscrow?: number
  avgAiScore?: number
  className?: string
}

const chartTooltipStyle = {
  contentStyle: {
    background: '#12121a',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px',
    color: '#fff',
  },
}

export const BusinessAnalytics = ({
  postedTasks,
  escrowVolume,
  aiScores,
  totalPosted = 0,
  totalEscrow = 0,
  avgAiScore = 0,
  className,
}: BusinessAnalyticsProps) => {
  const hasData = postedTasks.length > 0 || escrowVolume.length > 0

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <div className="grid gap-4 sm:grid-cols-3">
        <GlassPanel padding="md">
          <Text size="1" color="gray" className="uppercase tracking-wider">
            Tasks Posted
          </Text>
          <AnimatedCounter value={totalPosted} className="mt-2 block" />
        </GlassPanel>
        <GlassPanel padding="md">
          <Text size="1" color="gray" className="uppercase tracking-wider">
            Escrow Volume
          </Text>
          <AnimatedCounter
            value={totalEscrow}
            prefix="$"
            className="mt-2 block text-emerald-400"
          />
        </GlassPanel>
        <GlassPanel padding="md">
          <Text size="1" color="gray" className="uppercase tracking-wider">
            Avg AI Score
          </Text>
          <AnimatedCounter
            value={avgAiScore}
            suffix="%"
            className="mt-2 block text-indigo-400"
          />
        </GlassPanel>
      </div>

      {!hasData ? (
        <GlassPanel padding="lg">
          <Text size="2" color="gray" className="text-center">
            Post your first task to see analytics
          </Text>
        </GlassPanel>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <GlassPanel>
            <Heading size="3" className="mb-4 text-white">
              Posted Tasks
            </Heading>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={postedTasks}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
                  <Tooltip {...chartTooltipStyle} />
                  <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassPanel>

          <GlassPanel>
            <Heading size="3" className="mb-4 text-white">
              Escrow Volume
            </Heading>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={escrowVolume}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
                  <Tooltip {...chartTooltipStyle} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#22d3ee"
                    fill="#22d3ee"
                    fillOpacity={0.2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassPanel>

          <GlassPanel className="lg:col-span-2">
            <Heading size="3" className="mb-4 text-white">
              AI Review Scores
            </Heading>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={aiScores}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
                  <Tooltip {...chartTooltipStyle} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#a78bfa"
                    fill="#a78bfa"
                    fillOpacity={0.2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassPanel>
        </div>
      )}
    </div>
  )
}
