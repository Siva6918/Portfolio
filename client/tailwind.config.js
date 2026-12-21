/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        white: 'rgb(var(--color-textMain) / <alpha-value>)',
        black: 'rgb(var(--color-bg) / <alpha-value>)',
        // User Theme Colors
        iceSilver: {
          light: '#f1f5f9',
          DEFAULT: '#e2e8f0',
          dark: '#94a3b8',
        },
        marigold: {
          light: '#7dd3fc',
          DEFAULT: '#38bdf8',
          dark: '#0284c7',
          glow: 'rgba(56, 189, 248, 0.25)',
        },
        neonRose: {
          light: '#a5b4fc',
          DEFAULT: '#818cf8',
          dark: '#6366f1',
          glow: 'rgba(129, 140, 248, 0.25)',
        },
        themeBlack: {
          DEFAULT: '#0b0f19',
          surface: '#111827',
          card: '#151c2c',
          border: '#1f2937',
        },
        editorial: {
          bg: 'rgb(var(--color-bg) / <alpha-value>)',
          surface: 'rgb(var(--color-surface) / <alpha-value>)',
          border: 'rgb(var(--color-border) / <alpha-value>)',
          textMain: 'rgb(var(--color-textMain) / <alpha-value>)',
          textMuted: 'rgb(var(--color-textMuted) / <alpha-value>)',
          accent: 'rgb(var(--color-accent) / <alpha-value>)',
          accentHover: 'rgb(var(--color-accentHover) / <alpha-value>)',
          rose: 'rgb(var(--color-rose) / <alpha-value>)',
          marigold: 'rgb(var(--color-marigold) / <alpha-value>)',
          silver: 'rgb(var(--color-silver) / <alpha-value>)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        grotesk: ['Cormorant Garamond', 'Georgia', 'serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    },
  },
  plugins: [],
}
