'use client'

import { EmptyState, Heading, Text } from 'frosted-ui'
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
import { BarChart3, ClipboardList, DollarSign, Sparkles, Wallet } from 'lucide-react'
import { GlassPanel } from '@/components/ui/glass-panel'
import { MetricCard } from '@/components/ui/metric-card'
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
  pendingReview?: number
  totalSpent?: number
  avgAiScore?: number
  className?: string
}

const chartTooltipStyle = {
  contentStyle: {
    background: '#111111',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    color: '#eeeeee',
    fontSize: '12px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
  },
  cursor: { fill: 'rgba(255,255,255,0.04)' },
}

const axisTick = { fill: 'rgba(255,255,255,0.4)', fontSize: 11 }

const hasChartValues = (points: ChartPoint[]) =>
  points.some((point) => point.value > 0)

export const BusinessAnalytics = ({
  postedTasks,
  escrowVolume,
  aiScores,
  totalPosted = 0,
  totalEscrow = 0,
  pendingReview = 0,
  totalSpent = 0,
  avgAiScore = 0,
  className,
}: BusinessAnalyticsProps) => {
  const showCharts =
    hasChartValues(postedTasks) ||
    hasChartValues(escrowVolume) ||
    aiScores.length > 0

  return (
    <div className={cn('flex flex-col gap-8', className)}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Posted Tasks"
          value={totalPosted}
          icon={ClipboardList}
          accent="orange"
        />
        <MetricCard
          label="Escrowed"
          value={totalEscrow}
          prefix="$"
          icon={Wallet}
          accent="emerald"
        />
        <MetricCard
          label="Pending Review"
          value={pendingReview}
          icon={Sparkles}
          accent="purple"
        />
        <MetricCard
          label="Total Spent"
          value={totalSpent}
          prefix="$"
          icon={DollarSign}
          accent="default"
        />
      </div>

      <div>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <Heading size="5" className="text-white">
              Analytics
            </Heading>
            <Text size="2" className="mt-1 text-[var(--text-muted)]">
              Task volume, escrow flow, and AI review trends
            </Text>
          </div>
          {showCharts && avgAiScore > 0 && (
            <div className="hidden rounded-xl border border-white/8 bg-white/[0.03] px-4 py-2 text-right sm:block">
              <Text size="1" className="uppercase tracking-wider text-[var(--text-muted)]">
                Avg AI Score
              </Text>
              <Text size="4" weight="bold" className="text-violet-400">
                {avgAiScore}%
              </Text>
            </div>
          )}
        </div>

        {!showCharts ? (
          <GlassPanel padding="lg">
            <EmptyState.Root>
              <EmptyState.Header>
                <EmptyState.Media variant="soft" color="orange">
                  <BarChart3 className="size-8 text-white/60" aria-hidden />
                </EmptyState.Media>
                <EmptyState.Title>No analytics yet</EmptyState.Title>
                <EmptyState.Description>
                  Post and fund your first task to unlock charts and performance insights
                </EmptyState.Description>
              </EmptyState.Header>
            </EmptyState.Root>
          </GlassPanel>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {hasChartValues(postedTasks) && (
              <GlassPanel padding="md">
                <Heading size="3" className="mb-1 text-white">
                  Posted Tasks
                </Heading>
                <Text size="1" className="mb-5 text-[var(--text-muted)]">
                  Monthly task volume
                </Text>
                <div className="h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={postedTasks} barSize={28}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="label"
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                        width={32}
                      />
                      <Tooltip {...chartTooltipStyle} />
                      <Bar
                        dataKey="value"
                        fill="var(--whop-orange)"
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </GlassPanel>
            )}

            {hasChartValues(escrowVolume) && (
              <GlassPanel padding="md">
                <Heading size="3" className="mb-1 text-white">
                  Escrow Volume
                </Heading>
                <Text size="1" className="mb-5 text-[var(--text-muted)]">
                  Funds held over time
                </Text>
                <div className="h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={escrowVolume}>
                      <defs>
                        <linearGradient id="escrowGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#30A46C" stopOpacity={0.35} />
                          <stop offset="100%" stopColor="#30A46C" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="label"
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                        width={40}
                      />
                      <Tooltip {...chartTooltipStyle} />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="var(--success)"
                        strokeWidth={2}
                        fill="url(#escrowGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassPanel>
            )}

            {aiScores.length > 0 && (
              <GlassPanel padding="md" className="lg:col-span-2">
                <Heading size="3" className="mb-1 text-white">
                  AI Review Scores
                </Heading>
                <Text size="1" className="mb-5 text-[var(--text-muted)]">
                  Submission quality over recent weeks
                </Text>
                <div className="h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={aiScores}>
                      <defs>
                        <linearGradient id="aiScoreGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="label"
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[0, 100]}
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                        width={32}
                      />
                      <Tooltip {...chartTooltipStyle} />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#a78bfa"
                        strokeWidth={2}
                        fill="url(#aiScoreGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassPanel>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
