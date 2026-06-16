'use client'

import { Badge, Card, Heading, Text } from 'frosted-ui'
import { Lock, Shield } from 'lucide-react'
import type { PaymentStatus } from '@taskforge/shared'
import { StatusPill } from '@/components/ui/status-pill'
import { TxLink } from '@/components/ui/tx-link'
import { formatUsd } from '@/lib/utils'
import { cn } from '@/lib/utils'

type EscrowStatusCardProps = {
  amount: number
  tokenSymbol?: string
  status: PaymentStatus
  escrowTxHash?: string | null
  releaseTxHash?: string | null
  className?: string
}

export const EscrowStatusCard = ({
  amount,
  tokenSymbol = 'USDC',
  status,
  escrowTxHash,
  releaseTxHash,
  className,
}: EscrowStatusCardProps) => {
  const isEscrowed = status === 'escrowed' || status === 'release_pending'

  return (
    <Card
      variant="surface"
      size="3"
      className={cn(
        'border border-white/5 bg-white/[0.03]',
        isEscrowed && 'border-cyan-500/20',
        className,
      )}
    >
      <div className="flex flex-col gap-4 p-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-cyan-500/10">
              {isEscrowed ? (
                <Lock className="size-4 text-cyan-400" aria-hidden />
              ) : (
                <Shield className="size-4 text-white/50" aria-hidden />
              )}
            </div>
            <div>
              <Heading size="3" className="text-white">
                Escrow Status
              </Heading>
              <Text size="1" color="gray">
                On-chain payment protection
              </Text>
            </div>
          </div>
          <StatusPill status={status} />
        </div>

        <div className="rounded-xl bg-white/[0.03] p-4">
          <Text size="1" color="gray" className="uppercase tracking-wider">
            Amount Locked
          </Text>
          <Text size="6" weight="bold" className="mt-1 text-emerald-400">
            {formatUsd(amount, tokenSymbol)}
          </Text>
        </div>

        {escrowTxHash && (
          <div className="flex flex-col gap-1">
            <Text size="1" color="gray">Escrow Transaction</Text>
            <TxLink hash={escrowTxHash} />
          </div>
        )}

        {releaseTxHash && (
          <div className="flex flex-col gap-1">
            <Text size="1" color="gray">Release Transaction</Text>
            <TxLink hash={releaseTxHash} />
          </div>
        )}

        {!escrowTxHash && status === 'pending_escrow' && (
          <Badge variant="soft" color="warning" size="2">
            Awaiting escrow funding
          </Badge>
        )}
      </div>
    </Card>
  )
}
