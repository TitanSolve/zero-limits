/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#050509',
          darker: '#050814',
        },
        accent: {
          cyan: '#00d4ff',
          magenta: '#ff0080',
          blue: '#4d7cfe',
          purple: '#a855f7',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero-mobile': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.02em' }],
        'hero-desktop': ['6rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
        'h2-desktop': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h3-desktop': ['2rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
    },
  },
  plugins: [],
}
