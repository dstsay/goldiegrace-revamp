'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface ParallaxHeroProps {
  src: string
  alt: string
}

export function ParallaxHero({ src, alt }: ParallaxHeroProps) {
  const [offset, setOffset] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      // Only apply when section is in view
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        setOffset(window.scrollY * 0.35)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    // Oversized container so parallax movement never reveals edges
    <div ref={sectionRef} className="absolute inset-0 overflow-hidden">
      <div
        className="absolute -inset-[15%]"
        style={{ transform: `translateY(${offset}px)` }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover object-top"
          priority
        />
      </div>
    </div>
  )
}
