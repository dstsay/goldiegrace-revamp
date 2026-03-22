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
          ? 'bg-cream/95 backdrop-blur-sm'
          : 'bg-cream/60 backdrop-blur-sm'
      )}
    >
      <Container>
        <div className="flex items-center justify-between h-20 md:h-28">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Goldie Grace"
              width={320}
              height={120}
              className="h-16 md:h-24 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {mainNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'font-sans text-sm uppercase tracking-widest relative',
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
          </div>

          {/* CTA Link */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="font-sans text-xs uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 [@media(hover:hover)]:hover:text-gold underline"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={cn(
                  'w-full h-0.5 bg-charcoal transition-all duration-300',
                  isMobileMenuOpen && 'rotate-45 translate-y-2'
                )}
              />
              <span
                className={cn(
                  'w-full h-0.5 bg-charcoal transition-all duration-300',
                  isMobileMenuOpen && 'opacity-0'
                )}
              />
              <span
                className={cn(
                  'w-full h-0.5 bg-charcoal transition-all duration-300',
                  isMobileMenuOpen && '-rotate-45 -translate-y-2'
                )}
              />
            </div>
          </button>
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
          <div className="py-4 space-y-1">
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
