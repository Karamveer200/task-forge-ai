import { cn } from '@/lib/utils'
import { LANDING_COLORS } from '@/lib/landing/constants'

type FrostedCardProps = {
  children: React.ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
  as?: 'div' | 'article' | 'section'
}

const paddingMap = {
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-8',
}

export const FrostedCard = ({
  children,
  className,
  padding = 'md',
  as: Tag = 'div',
}: FrostedCardProps) => (
  <Tag
    className={cn(
      'rounded-2xl border backdrop-blur-xl',
      paddingMap[padding],
      className,
    )}
    style={{
      backgroundColor: LANDING_COLORS.cardBg,
      borderColor: LANDING_COLORS.cardBorder,
    }}
  >
    {children}
  </Tag>
)
