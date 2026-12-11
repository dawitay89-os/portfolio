import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dark navy palette matching the Reband UI
        navy: {
          50:  '#e8eaf6',
          100: '#c5c9e8',
          200: '#9fa5d8',
          300: '#7880c8',
          400: '#5a63bc',
          500: '#3c47b0',
          600: '#3540a9',
          700: '#2b35a0',
          800: '#202a97',
          900: '#0d1a87',
        },
        dark: {
          bg:      '#0d1117',
          surface: '#161b22',
          card:    '#1c2230',
          border:  '#2d3748',
          hover:   '#252f3f',
        },
        accent: {
          blue:   '#4f7cff',
          purple: '#8b5cf6',
          cyan:   '#06b6d4',
          pink:   '#ec4899',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'glass': 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0))',
      },
      boxShadow: {
        'glass':    '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'card':     '0 4px 24px rgba(0,0,0,0.4)',
        'glow-blue': '0 0 20px rgba(79,124,255,0.3)',
        'glow-purple':'0 0 20px rgba(139,92,246,0.3)',
      },
      animation: {
        'float':    'float 6s ease-in-out infinite',
        'glow':     'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in':  'fadeIn 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        glow: {
          from: { boxShadow: '0 0 10px rgba(79,124,255,0.2)' },
          to:   { boxShadow: '0 0 30px rgba(79,124,255,0.6)' },
        },
        slideUp: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to:   { transform: 'translateY(0)',    opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
