import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFEF9',
          100: '#FFFCF0',
          200: '#FFF8E1',
          300: '#FFF3D0',
          400: '#FFEDBA',
          500: '#FBF5EB',
          DEFAULT: '#FBF5EB',
        },
        gold: {
          50: '#FFFEF5',
          100: '#FEF9E7',
          200: '#FCF0C8',
          300: '#F9E4A0',
          400: '#F5D478',
          500: '#D4AF37',
          600: '#B8941E',
          700: '#9A7B1A',
          800: '#7C6315',
          900: '#5E4A10',
          DEFAULT: '#D4AF37',
        },
        champagne: {
          DEFAULT: '#F7E7CE',
          light: '#FCF3E8',
          dark: '#E8D4B8',
        },
        ivory: {
          DEFAULT: '#FFFFF0',
          warm: '#FAF8F5',
        },
        charcoal: {
          DEFAULT: '#1A1A1A',
          light: '#2D2D2D',
          lighter: '#404040',
        },
        rose: {
          blush: '#F5E1E3',
          petal: '#FADADD',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Playfair Display', 'Georgia', 'serif'],
        display: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-montserrat)', 'Montserrat', 'Helvetica Neue', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-xl': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'display-md': ['2.25rem', { lineHeight: '1.2', letterSpacing: '0' }],
        'display-sm': ['1.875rem', { lineHeight: '1.3', letterSpacing: '0' }],
        'heading-xl': ['1.5rem', { lineHeight: '1.4', letterSpacing: '0.05em' }],
        'heading-lg': ['1.25rem', { lineHeight: '1.4', letterSpacing: '0.05em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
        'body': ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'caption': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.1em' }],
      },
      borderRadius: {
        'luxury': '0.125rem',
      },
      boxShadow: {
        'luxury': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'luxury-hover': '0 8px 30px rgba(0, 0, 0, 0.12)',
        'gold': '0 4px 20px rgba(212, 175, 55, 0.15)',
        'gold-hover': '0 8px 30px rgba(212, 175, 55, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-up': 'fadeUp 0.8s ease-out',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
