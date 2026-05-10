import type { Config } from 'tailwindcss'

const config: Config = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        kumkum: {
          50:  '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
          DEFAULT: '#C2185B',
        },
        turmeric: {
          DEFAULT: '#F9A825',
          dark: '#F57F17',
          light: '#FFF9C4',
        },
        indigo: {
          deep: '#1A237E',
        },
        jasmine: {
          white: '#FFF8F0',
          cream: '#FFF3E0',
        }
      },
      fontFamily: {
        display: ['Yatra One', 'serif'],
        body: ['Hind Madurai', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'kolam-pattern': "url('/patterns/kolam.svg')",
        'silk-texture': "url('/patterns/silk.png')",
        'hero-gradient': "linear-gradient(135deg, #C2185B 0%, #F9A825 50%, #1A237E 100%)",
        'card-gradient': "linear-gradient(135deg, rgba(194,24,91,0.05) 0%, rgba(249,168,37,0.05) 100%)",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-ring': 'pulseRing 1.25s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.3s ease-in',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.33)', opacity: '1' },
          '80%, 100%': { transform: 'scale(1)', opacity: '0' },
        }
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'card': '0 4px 20px rgba(194,24,91,0.08)',
        'card-hover': '0 8px 40px rgba(194,24,91,0.16)',
        'premium': '0 0 0 2px #F9A825, 0 4px 20px rgba(249,168,37,0.3)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}

export default config
