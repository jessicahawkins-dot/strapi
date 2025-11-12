import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{vue,js,ts,jsx,tsx}",
    "./components/**/*.{vue,js,ts,jsx,tsx}",
    "./layouts/**/*.{vue,js,ts,jsx,tsx}",
    "./pages/**/*.{vue,js,ts,jsx,tsx}",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
    "./node_modules/preline/dist/*.js"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2B7A9F', // Steel blue from TERRITORY text and left shield
          50: '#EBF5F9',
          100: '#D7EBF3',
          200: '#AFD7E7',
          300: '#87C3DB',
          400: '#5FAFCF',
          500: '#2B7A9F',
          600: '#236586',
          700: '#1B506D',
          800: '#133B54',
          900: '#0B263B',
          950: '#06131E',
        },
        secondary: {
          DEFAULT: '#3F4244', // Dark charcoal from TITAN text and right shield
          50: '#F5F5F6',
          100: '#EBEBEC',
          200: '#D7D7D9',
          300: '#C3C4C6',
          400: '#AFB0B3',
          500: '#3F4244',
          600: '#36383A',
          700: '#2D2E30',
          800: '#242526',
          900: '#1B1C1D',
          950: '#0E0E0F',
        },
        accent: {
          DEFAULT: '#1F5F8B', // Darker blue accent from logo
          light: '#2B7A9F',
          dark: '#164866',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [
    forms,
  ],
}