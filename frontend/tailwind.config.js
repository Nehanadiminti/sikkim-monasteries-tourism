/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold:    { DEFAULT: '#C9933A', light: '#E8B96A', pale: '#F5E6C8' },
        crimson: { DEFAULT: '#7B1F2E', deep: '#4A0F1A' },
        mist:    '#D4DCE8',
        parchment: '#FAF4E8',
        dark:    '#0E0A05',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        heading: ['Cinzel', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
