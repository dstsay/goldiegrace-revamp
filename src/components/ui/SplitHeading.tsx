'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface SplitHeadingProps {
  /** Each string becomes one line. Words within a line are staggered individually. */
  lines: string[]
  className?: string
  /** Delay between each word in ms */
  staggerMs?: number
  /** Duration of each word's transition in ms */
  durationMs?: number
  tag?: 'h1' | 'h2' | 'h3'
}

export function SplitHeading({
  lines,
  className,
  staggerMs = 120,
  durationMs = 700,
  tag: Tag = 'h1',
}: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [visible, setVisible] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      setReducedMotion(true)
      setVisible(true)
      return
    }

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  let wordIndex = 0

  return (
    <Tag ref={ref} className={cn(className)} aria-label={lines.join(' ')}>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {line.split(' ').map((word) => {
            const currentIndex = wordIndex++
            const delay = currentIndex * staggerMs

            return (
              <span
                key={currentIndex}
                className="inline-block overflow-hidden leading-[1.05]"
              >
                <span
                  className="inline-block"
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          transform: visible ? 'translateY(0)' : 'translateY(110%)',
                          opacity: visible ? 1 : 0,
                          transition: visible
                            ? `transform ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, opacity ${durationMs}ms ease ${delay}ms`
                            : 'none',
                        }
                  }
                  aria-hidden="true"
                >
                  {word}
                </span>
                {/* Non-breaking space between words (not after last word) */}
                {'\u00A0'}
              </span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}
