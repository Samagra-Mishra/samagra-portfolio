/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        navy: {
          50: '#f4f7fb',
          100: '#e5edf7',
          200: '#c4d7ef',
          300: '#94b8e0',
          400: '#5f93cc',
          500: '#3d74b4',
          600: '#2d5c99',
          700: '#25497c',
          800: '#1e3a63',
          900: '#12203c',
          950: '#070d1b',
        },
        accent: {
          DEFAULT: '#38bdf8',
          soft: '#7dd3fc',
          dim: '#0ea5e9',
        },
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(56,189,248,0.14), transparent 70%)',
      },
    },
  },
  plugins: [],
};
