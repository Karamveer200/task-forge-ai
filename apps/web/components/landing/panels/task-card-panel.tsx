'use client'

import { Clock, DollarSign, Sparkles } from 'lucide-react'
import { Badge, Text } from 'frosted-ui'
import { FrostedCard } from '@/components/landing/frosted-card'
import { StatusPill } from '@/components/ui/status-pill'

export const TaskCardPanel = () => (
  <FrostedCard padding="md" className="w-full max-w-sm">
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <Text size="1" color="gray" className="uppercase tracking-wider">
            Task #TF-4821
          </Text>
          <Text size="4" weight="medium" className="text-[#eeeeee]">
            Product photo retouching
          </Text>
        </div>
        <StatusPill status="open" />
      </div>

      <Text size="2" color="gray" className="leading-relaxed">
        Edit 12 product images for e-commerce listing. Remove backgrounds, adjust lighting, export PNG.
      </Text>

      <div className="flex flex-wrap gap-2">
        {['Design', 'Photography', 'E-commerce'].map((tag) => (
          <Badge key={tag} variant="soft" color="gray" size="1">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-4">
        <div className="flex items-center gap-2">
          <DollarSign className="size-4 text-[#30A46C]" aria-hidden />
          <Text size="3" weight="bold" className="text-[#eeeeee]">
            85 USDC
          </Text>
        </div>
        <div className="flex items-center gap-2 text-[#7b7b7b]">
          <Clock className="size-3.5" aria-hidden />
          <Text size="1" color="gray">Due in 48h</Text>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-lg bg-[#30A46C]/10 px-3 py-2">
        <Sparkles className="size-3.5 text-[#30A46C]" aria-hidden />
        <Text size="1" className="text-[#30A46C]">
          AI escrow verified · Funded
        </Text>
      </div>
    </div>
  </FrostedCard>
)
