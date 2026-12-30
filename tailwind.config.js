/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#1c1a17',
          soft: '#292622',
          light: '#3a362f',
        },
        cream: {
          DEFAULT: '#faf7f2',
          dark: '#f1ebe1',
          deep: '#e7dfd1',
        },
        gold: {
          light: '#e8c878',
          DEFAULT: '#c9a24b',
          dark: '#a8823a',
        },
        copper: {
          light: '#d99a6c',
          DEFAULT: '#b9764a',
          dark: '#9a5f39',
        },
        sage: {
          light: '#a8b5a0',
          DEFAULT: '#7d8f75',
          dark: '#5f7059',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
