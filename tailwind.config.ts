import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'white-warm': '#F9F7F4',
        'white-cool': '#F4F6F9',
        'off-black': '#0D0D0D',
        'crystal': '#B8D4E3',
        'crystal-deep': '#7AAFC9',
        'crystal-glow': 'rgba(184, 212, 227, 0.25)',
        'text-primary': '#111111',
        'text-secondary': '#555555',
        'text-tertiary': '#999999',
      },
      fontFamily: {
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs-label': ['11px', { letterSpacing: '0.15em' }],
        'sm-fine': ['13px', { lineHeight: '1.5' }],
        'lg-intro': ['20px', { lineHeight: '1.5' }],
        'xl-card': ['28px', { lineHeight: '1.2' }],
        '2xl-section': ['40px', { lineHeight: '1.1' }],
        '3xl-sub': ['64px', { lineHeight: '1.05' }],
        'hero': ['clamp(64px, 12vw, 120px)', { lineHeight: '0.92', letterSpacing: '-0.05em' }],
        'mega': ['clamp(80px, 15vw, 160px)', { lineHeight: '0.88', letterSpacing: '-0.05em' }],
      },
      spacing: {
        'section': 'clamp(80px, 10vw, 160px)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0.0, 0.2, 1.0)',
        'enter': 'cubic-bezier(0.0, 0.0, 0.2, 1.0)',
        'exit': 'cubic-bezier(0.4, 0.0, 1.0, 1.0)',
        'expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        'instant': '100ms',
        'fast': '200ms',
        'base': '400ms',
        'slow': '700ms',
        'cinematic': '1200ms',
      },
    },
  },
  plugins: [],
}
export default config
