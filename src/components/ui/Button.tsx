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
  const baseStyles =
    'inline-flex items-center justify-center ' +
    'font-sans font-medium uppercase tracking-widest ' +
    'rounded-luxury ' +
    'transition-all duration-300 ' +
    'active:scale-95 ' +
    'disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary:
      'bg-gold text-white shadow-gold ' +
      '[@media(hover:hover)]:hover:shadow-gold-hover ' +
      '[@media(hover:hover)]:hover:-translate-y-0.5',
    secondary:
      'bg-charcoal text-white ' +
      '[@media(hover:hover)]:hover:bg-charcoal-light ' +
      '[@media(hover:hover)]:hover:-translate-y-0.5',
    outline:
      'border-2 border-gold text-gold bg-transparent ' +
      '[@media(hover:hover)]:hover:bg-gold ' +
      '[@media(hover:hover)]:hover:text-white',
    ghost:
      'text-gold relative ' +
      'after:absolute after:bottom-0 after:left-0 after:right-0 ' +
      'after:h-0.5 after:bg-gold ' +
      'after:scale-x-0 after:transition-transform after:duration-300 after:origin-left ' +
      '[@media(hover:hover)]:hover:text-gold-600 ' +
      '[@media(hover:hover)]:hover:after:scale-x-100',
  }

  const sizes = {
    sm: 'min-h-[44px] px-4 py-2 text-xs',
    md: 'min-h-[44px] px-6 py-3 text-sm',
    lg: 'min-h-[48px] px-8 py-4 text-sm',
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
