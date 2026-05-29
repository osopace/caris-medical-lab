import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C62828',
          50: '#FFEBEE',
          100: '#FFCDD2',
          400: '#EF5350',
          500: '#C62828',
          600: '#B71C1C',
          700: '#B71C1C',
          900: '#7F0000',
        },
        teal: {
          DEFAULT: '#00C2A8',
          50: '#E0F7F4',
          100: '#B2EBE4',
          400: '#26D0BC',
          500: '#00C2A8',
          600: '#00A896',
          700: '#008F7E',
        },
        navy: {
          DEFAULT: '#0A1628',
          light: '#0F2137',
          medium: '#162236',
        },
        slate: {
          DEFAULT: '#1E293B',
          light: '#64748B',
        },
        'gray-bg': '#F8FAFC',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 20px rgba(0,0,0,0.07)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.15)',
        nav: '0 2px 20px rgba(0,0,0,0.08)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #FFF5F5 0%, #FFEBEE 50%, #FFF8F8 100%)',
        'navy-gradient': 'linear-gradient(135deg, #0A1628 0%, #0F2137 100%)',
        'teal-gradient': 'linear-gradient(135deg, #00C2A8 0%, #00A896 100%)',
      },
    },
  },
  plugins: [],
}

export default config
