import { cn } from '@/lib/utils'
import Link from 'next/link'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  href?: string
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  href,
  className,
  onClick,
  type = 'button',
}: ButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center
    font-sans font-medium uppercase tracking-widest
    rounded-luxury
    transition-all duration-300
    disabled:opacity-50 disabled:cursor-not-allowed
  `

  const variants = {
    primary: `
      bg-gold text-white
      shadow-gold hover:shadow-gold-hover
      hover:-translate-y-0.5
    `,
    secondary: `
      bg-charcoal text-white
      hover:bg-charcoal-light
      hover:-translate-y-0.5
    `,
    outline: `
      border-2 border-gold text-gold
      bg-transparent hover:bg-gold hover:text-white
    `,
    ghost: `
      text-gold hover:text-gold-600
      relative
      after:absolute after:bottom-0 after:left-0 after:right-0
      after:h-0.5 after:bg-gold
      after:scale-x-0 hover:after:scale-x-100
      after:transition-transform after:duration-300 after:origin-left
    `,
  }

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-sm',
  }

  const classes = cn(baseStyles, variants[variant], sizes[size], className)

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
