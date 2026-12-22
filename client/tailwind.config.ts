import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#071426',
          900: '#0B1D35',
          800: '#102743',
          700: '#18375E',
        },
        brand: {
          blue: '#2563EB',
          electric: '#3B82F6',
          cyan: '#22D3EE',
        },
        surface: {
          light: '#F3F7FC',
          ink: '#14243B',
        },
        slate: {
          primary: '#F8FAFC',
          secondary: '#A9B9CE',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      backgroundImage: {
        'tech-gradient': 'linear-gradient(135deg, #2563EB 0%, #22D3EE 100%)',
        'navy-radial':
          'radial-gradient(circle at 50% 0%, rgba(37, 99, 235, 0.22), rgba(7, 20, 38, 0) 65%)',
      },
      boxShadow: {
        glow: '0 0 36px -8px rgba(34, 211, 238, 0.35)',
        'glow-blue': '0 12px 40px -12px rgba(37, 99, 235, 0.45)',
        'card-dark': '0 20px 50px -24px rgba(2, 8, 20, 0.85)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'pulse-ring': {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.04)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'gradient-shift': 'gradient-shift 6s ease infinite',
        'pulse-ring': 'pulse-ring 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
