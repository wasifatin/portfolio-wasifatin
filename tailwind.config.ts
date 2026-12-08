import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8F0',
        caramel: '#C08552',
        brown: '#8C5A3C',
        espresso: '#4B2E2B',
        'espresso-deep': '#3C2522',
        'espresso-darker': '#2E1D1B',
        'accent-soft': '#D0A27A',
        'hero-glow': '#6C4434',
      },
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      transitionTimingFunction: {
        primary: 'cubic-bezier(0.22, 1, 0.36, 1)',
        shelf: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
      },
      boxShadow: {
        'espresso-sm': '0 4px 16px -4px rgba(46, 29, 27, 0.55)',
        'espresso-lg': '0 24px 64px -16px rgba(46, 29, 27, 0.85)',
        'caramel-glow': '0 0 28px -6px var(--accent)',
      },
    },
  },
  plugins: [],
};

export default config;
