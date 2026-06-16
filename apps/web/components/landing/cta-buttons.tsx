import Link from 'next/link'
import { cn } from '@/lib/utils'

type CtaButtonsProps = {
  className?: string
  primaryHref?: string
  secondaryHref?: string
  primaryLabel?: string
  secondaryLabel?: string
}

export const CtaButtons = ({
  className,
  primaryHref = '/marketplace',
  secondaryHref = '/tasks/new',
  primaryLabel = 'Start Earning',
  secondaryLabel = 'Post a Task',
}: CtaButtonsProps) => (
  <div className={cn('flex flex-wrap gap-3', className)}>
    <Link
      href={primaryHref}
      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-[#FA4616] px-6 text-sm font-medium text-white transition-colors hover:bg-[#FF5C2E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA4616]"
    >
      {primaryLabel}
    </Link>
    <Link
      href={secondaryHref}
      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-6 text-sm font-medium text-[#eeeeee] backdrop-blur-xl transition-colors hover:border-[#FA4616]/30 hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA4616]"
    >
      {secondaryLabel}
    </Link>
  </div>
)
