/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#05030B',
        card: '#111018',
        purple: {
          DEFAULT: '#8B5CF6',
          glow: '#A855F7',
        },
        ink: '#FFFFFF',
        muted: '#B5B5C3',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 60px -10px rgba(168,85,247,0.45)',
        'glow-sm': '0 0 24px -6px rgba(168,85,247,0.5)',
      },
      keyframes: {
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        'spin-reverse': { to: { transform: 'rotate(-360deg)' } },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.7', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 24s linear infinite',
        'spin-reverse': 'spin-reverse 18s linear infinite',
        'pulse-soft': 'pulse-soft 4.5s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
