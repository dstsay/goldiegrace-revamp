'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface DividerProps {
  className?: string
  variant?: 'simple' | 'ornamental' | 'text'
  text?: string
}

function ShimmerLine({ className }: { className?: string }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={cn('relative overflow-hidden bg-taupe', className)}>
      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/50 to-transparent transition-transform duration-1000 ease-in-out"
        style={{ transform: isVisible ? 'translateX(200%)' : 'translateX(-200%)' }}
      />
    </div>
  )
}

export function Divider({ className, variant = 'simple', text }: DividerProps) {
  if (variant === 'ornamental') {
    return (
      <div className={cn('flex items-center justify-center gap-4 py-6 sm:py-8', className)}>
        <ShimmerLine className="h-px w-16" />
        <div className="w-1 h-1 rounded-full bg-gold" aria-hidden="true" />
        <ShimmerLine className="h-px w-16" />
      </div>
    )
  }

  if (variant === 'text' && text) {
    return (
      <div className={cn('flex items-center gap-4 py-4 sm:py-6', className)}>
        <ShimmerLine className="flex-1 h-px" />
        <span className="font-sans text-caption uppercase tracking-widest text-charcoal/40">
          {text}
        </span>
        <ShimmerLine className="flex-1 h-px" />
      </div>
    )
  }

  return <ShimmerLine className={cn('h-px', className)} />
}
