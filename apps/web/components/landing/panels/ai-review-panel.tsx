'use client'

import { CheckCircle2, XCircle } from 'lucide-react'
import { Text } from 'frosted-ui'
import { FrostedCard } from '@/components/landing/frosted-card'
import { ScoreRing } from '@/components/ui/score-ring'

const criteria = [
  { label: 'Deliverable match', score: 98, pass: true },
  { label: 'Image quality', score: 96, pass: true },
  { label: 'Format compliance', score: 100, pass: true },
  { label: 'Brand guidelines', score: 94, pass: true },
]

export const AiReviewPanel = () => (
  <FrostedCard padding="md" className="w-full max-w-sm">
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <Text size="1" color="gray" className="uppercase tracking-wider">
            AI Review
          </Text>
          <Text size="3" weight="medium" className="text-[#eeeeee]">
            Submission #SUB-9284
          </Text>
        </div>
        <ScoreRing score={97} size={72} strokeWidth={6} />
      </div>

      <div className="flex flex-col gap-2">
        {criteria.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-lg bg-white/[0.02] px-3 py-2"
          >
            <div className="flex items-center gap-2">
              {item.pass ? (
                <CheckCircle2 className="size-4 text-[#30A46C]" aria-hidden />
              ) : (
                <XCircle className="size-4 text-[#E54D2E]" aria-hidden />
              )}
              <Text size="2" className="text-[#b4b4b4]">{item.label}</Text>
            </div>
            <Text size="2" weight="medium" className="tabular-nums text-[#eeeeee]">
              {item.score}%
            </Text>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-[#30A46C]/30 bg-[#30A46C]/10 px-3 py-2">
        <Text size="2" className="text-[#30A46C]">
          Approved — Payment release initiated
        </Text>
      </div>
    </div>
  </FrostedCard>
)
