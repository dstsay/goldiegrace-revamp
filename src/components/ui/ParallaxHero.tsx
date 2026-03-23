'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface ParallaxHeroProps {
  src: string
  alt: string
  /** Optional image shown on mobile/tablet (below md breakpoint) */
  mobileSrc?: string
}

export function ParallaxHero({ src, alt, mobileSrc }: ParallaxHeroProps) {
  const [offset, setOffset] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        setOffset(window.scrollY * 0.35)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div ref={sectionRef} className="absolute inset-0 overflow-hidden">
      <div
        className="absolute -inset-[15%]"
        style={{ transform: `translateY(${offset}px)` }}
      >
        {/* Desktop image */}
        <div className={mobileSrc ? 'absolute inset-0 hidden md:block' : 'absolute inset-0'}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes="100vw"
            className="object-cover object-top"
            priority
          />
        </div>

        {/* Mobile / tablet image */}
        {mobileSrc && (
          <div className="absolute inset-0 md:hidden">
            <Image
              src={mobileSrc}
              alt={alt}
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority
            />
          </div>
        )}
      </div>
    </div>
  )
}
