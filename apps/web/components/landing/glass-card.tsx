import { cn } from '@/lib/utils'
import { glassCardClass } from '@/lib/landing/tokens'

type GlassCardProps = {
  children: React.ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
  as?: 'div' | 'article' | 'section'
  hover?: boolean
}

const paddingMap = {
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-8',
}

export const GlassCard = ({
  children,
  className,
  padding = 'md',
  as: Tag = 'div',
  hover = false,
}: GlassCardProps) => (
  <Tag
    className={cn(
      glassCardClass,
      paddingMap[padding],
      hover && 'cursor-pointer transition-colors hover:border-[#FA4616]/25 hover:bg-white/[0.06]',
      className,
    )}
  >
    {children}
  </Tag>
)
