import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#17191c',
          900: '#1d2024',
          850: '#23262a',
          800: '#292d31',
          700: '#34393e',
        },
        accent: {
          cyan: '#a5c3cc',
          violet: '#a5c3cc',
          mint: '#a5c3cc',
          amber: '#a5c3cc',
          rose: '#a5c3cc',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 18px 40px -28px rgba(0,0,0,0.65)',
      },
    },
  },
  plugins: [],
};

export default config;
