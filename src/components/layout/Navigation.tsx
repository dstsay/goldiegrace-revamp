'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Container } from '@/components/ui/Container'
import { mainNavItems } from '@/data/navigation'

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-400',
        isScrolled || !isHome
          ? 'bg-cream/90 backdrop-blur-sm'
          : 'bg-cream/95 backdrop-blur-sm'
      )}
    >
      <Container>
        {/* Logo row — centered, mobile hamburger absolute right */}
        <div className="relative flex items-center justify-center h-20 md:h-28">
          <Link href="/" className="flex items-center">
            <Image
              src="/gallery/goldie-grace-logo-stacked.png"
              alt="Goldie Grace"
              width={320}
              height={120}
              className="h-14 md:h-20 w-auto"
              priority
            />
          </Link>

          {/* Mobile Menu Button — absolute right */}
          <button
            className="absolute right-0 md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={cn('w-full h-0.5 bg-charcoal transition-all duration-300', isMobileMenuOpen && 'rotate-45 translate-y-2')} />
              <span className={cn('w-full h-0.5 bg-charcoal transition-all duration-300', isMobileMenuOpen && 'opacity-0')} />
              <span className={cn('w-full h-0.5 bg-charcoal transition-all duration-300', isMobileMenuOpen && '-rotate-45 -translate-y-2')} />
            </div>
          </button>
        </div>

        {/* Desktop nav links — centered row below logo */}
        <div className="hidden md:flex items-center justify-center gap-10 pb-5 border-t border-taupe/30 pt-4">
          {mainNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'font-sans text-xs uppercase tracking-widest relative',
                'after:absolute after:bottom-0 after:left-0 after:right-0',
                'after:h-px after:bg-gold',
                'after:scale-x-0 [@media(hover:hover)]:hover:after:scale-x-100',
                'after:transition-transform after:origin-left',
                'transition-colors duration-300',
                'text-charcoal [@media(hover:hover)]:hover:text-gold',
                pathname === item.href && 'after:scale-x-100'
              )}
            >
              {item.label}
            </Link>
          ))}
          <span className="text-taupe/50 text-xs select-none">|</span>
          <Link
            href="/contact"
            className="font-sans text-xs uppercase tracking-widest text-charcoal transition-colors duration-300 [@media(hover:hover)]:hover:text-gold"
          >
            Book Now
          </Link>
        </div>
      </Container>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden absolute top-full left-0 right-0',
          'bg-cream backdrop-blur-sm border-b border-gold/10',
          'transition-all duration-300 overflow-hidden',
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <Container>
          <div className="py-4 space-y-1 text-center">
            {mainNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'block font-sans text-sm uppercase tracking-widest py-3',
                  'text-charcoal transition-colors',
                  pathname === item.href ? 'text-gold' : 'active:text-gold'
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 pb-2">
              <Link
                href="/contact"
                className="block font-sans text-sm uppercase tracking-widest py-3 text-charcoal transition-colors active:text-gold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book Now
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </nav>
  )
}
