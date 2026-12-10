import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F3F1EC',
        sand: '#E9E6DF',
        line: '#DAD6CE',
        ink: { DEFAULT: '#121212', 2: '#1F1F1E', 3: '#3A3835' },
        muted: '#5C5A56',
        dim: '#A8A49D',
        faint: '#8F8B84',
        // Цвета логотипа
        teal: { DEFAULT: '#00A08F', light: '#2CC2AE', dark: '#007A6C' },
        brand: { red: '#F62B29', 'red-dark': '#D41F1D' },
      },
      fontFamily: {
        sans: ['"Onest Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        site: '1280px',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
}
export default config
