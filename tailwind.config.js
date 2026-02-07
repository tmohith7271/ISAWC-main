/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#004aad',
          dark: '#15589c',
          medium: '#228cc8',
          light: '#2bb6d7',
          lighter: '#a6f1f4',
          lightest: '#ebfffd',
        },
        white: '#ffffff',
      },
    },
  },
  plugins: [],
};