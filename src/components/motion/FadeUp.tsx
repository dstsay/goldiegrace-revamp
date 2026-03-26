'use client'

import { cn } from '@/lib/utils'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

interface FadeUpProps {
  children: React.ReactNode
  className?: string
  delay?: number
  threshold?: number
}

export function FadeUp({ children, className, delay = 0, threshold = 0.1 }: FadeUpProps) {
  const { ref, isVisible } = useIntersectionObserver({ threshold })

  return (
    <div
      ref={ref}
      className={cn('transition-all duration-700 ease-out', className)}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(1.5rem)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}
