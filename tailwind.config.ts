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
        // 80% — warm neutral backgrounds
        cream: {
          DEFAULT: '#f6f3ee',   // primary background
        },
        stone: {
          DEFAULT: '#faf6f2',   // light surface (replaces white sections/cards)
        },
        champagne: {
          DEFAULT: '#efe6db',   // secondary background, CTA sections
        },
        taupe: {
          DEFAULT: '#d8c7b3',   // borders, dividers
        },
        dark_taupe: {
          DEFAULT: '#a08e82',
        },
        // 15% — dark text / strong backgrounds
        charcoal: {
          DEFAULT: '#2f2622',
          light: '#4a3d39',
          lighter: '#5e5057',
        },
        // 5% — accent colors
        gold: {
          50: '#fdf8ef',
          100: '#f8edda',
          200: '#f0dbb5',
          300: '#e7c890',
          400: '#e0c07a',
          500: '#d9b76d',
          600: '#b89958',
          700: '#967c46',
          800: '#745f36',
          900: '#534426',
          DEFAULT: '#d9b76d',
        },
        burgundy: {
          DEFAULT: '#6e2c2f',
          light: '#8b3a3e',
        },
      },
      fontFamily: {
        serif:    ['var(--font-playfair)', 'Playfair Display', 'Georgia', 'serif'],
        display:  ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans:     ['var(--font-montserrat)', 'Montserrat', 'Helvetica Neue', 'sans-serif'],
        elegant:  ['var(--font-elegant-season)', 'Georgia', 'serif'],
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
        'gold': '0 4px 20px rgba(217, 183, 109, 0.15)',
        'gold-hover': '0 8px 30px rgba(217, 183, 109, 0.25)',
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
