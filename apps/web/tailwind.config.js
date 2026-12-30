import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: { 700: '#234b38', 800: '#19332a' },
        leaf: { 300: '#d6e87b', 600: '#718d4e' },
        canvas: '#f7f8f3',
      },
      fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Manrope', 'sans-serif'] },
      borderRadius: { card: '0.75rem' },
    },
  },
  plugins: [forms],
};
