import { cn } from '@/lib/utils'

type SectionLabelProps = {
  children: React.ReactNode
  className?: string
}

export const SectionLabel = ({ children, className }: SectionLabelProps) => (
  <span
    className={cn(
      'inline-flex items-center rounded-full border border-[#FA4616]/30 bg-[#FA4616]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-[#FA4616] backdrop-blur-md',
      className,
    )}
  >
    {children}
  </span>
)
