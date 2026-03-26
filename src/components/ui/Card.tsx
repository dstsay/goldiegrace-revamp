import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  variant?: 'elevated' | 'outlined' | 'flat'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hover?: boolean
}

export function Card({
  children,
  className,
  variant = 'elevated',
  padding = 'md',
  hover = true,
}: CardProps) {
  const variants = {
    elevated: 'bg-stone',
    outlined: 'border border-charcoal/10 bg-stone/50',
    flat: 'bg-champagne',
  }

  const paddings = {
    none: '',
    sm: 'p-3 sm:p-4',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
  }

  const hoverStyles = hover
    ? 'transition-all duration-300 [@media(hover:hover)]:hover:border-charcoal/20'
    : ''

  return (
    <div
      className={cn(
        'rounded-luxury',
        variants[variant],
        paddings[padding],
        hoverStyles,
        className
      )}
    >
      {children}
    </div>
  )
}
