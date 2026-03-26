'use client'

import { cn } from '@/lib/utils'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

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
  const { ref, isVisible, reducedMotion } = useIntersectionObserver<HTMLHeadingElement>({
    threshold: 0.15,
    respectReducedMotion: true,
  })

  let wordIndex = 0

  return (
    <Tag ref={ref} className={cn(className)} aria-label={lines.join(' ')}>
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="block">
          {line.split(' ').map((word) => {
            const currentIndex = wordIndex++
            const delay = currentIndex * staggerMs

            return (
              <div key={currentIndex} className="inline-block overflow-hidden leading-[1.05]">
                <div
                  className="inline-block"
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          transform: isVisible ? 'translateY(0)' : 'translateY(110%)',
                          opacity: isVisible ? 1 : 0,
                          transition: isVisible
                            ? `transform ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, opacity ${durationMs}ms ease ${delay}ms`
                            : 'none',
                        }
                  }
                  aria-hidden="true"
                >
                  {word}
                </div>
                {'\u00A0'}
              </div>
            )
          })}
        </div>
      ))}
    </Tag>
  )
}
