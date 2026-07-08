/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#0A0D12',
          900: '#10141B',
          850: '#141922',
          800: '#1A2029',
          700: '#232A35',
          600: '#2E3644',
        },
        ink: {
          100: '#E8EDF3',
          300: '#AEB8C4',
          500: '#78838F',
        },
        brand: {
          400: '#6FA3E0',
          500: '#4C7EC7',
          600: '#3A63A3',
        },
        status: {
          safe: '#3B82F6',
          warn: '#E8B93F',
          critical: '#E5484D',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        panel: '0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.03)',
        glow: '0 0 0 1px rgba(76,126,199,0.35), 0 0 24px rgba(76,126,199,0.12)',
      },
      borderRadius: {
        card: '10px',
      },
    },
  },
  plugins: [],
}
