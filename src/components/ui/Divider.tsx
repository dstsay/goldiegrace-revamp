import { cn } from '@/lib/utils'

interface DividerProps {
  className?: string
  variant?: 'simple' | 'ornamental' | 'text'
  text?: string
}

export function Divider({ className, variant = 'simple', text }: DividerProps) {
  if (variant === 'ornamental') {
    return (
      <div className={cn('flex items-center justify-center gap-4 py-6 sm:py-8', className)}>
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/50" />
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6 text-gold"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
        </svg>
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/50" />
      </div>
    )
  }

  if (variant === 'text' && text) {
    return (
      <div className={cn('flex items-center gap-4 py-4 sm:py-6', className)}>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/30" />
        <span className="font-sans text-caption uppercase tracking-widest text-gold">
          {text}
        </span>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/30" />
      </div>
    )
  }

  return (
    <div className={cn('h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent', className)} />
  )
}
