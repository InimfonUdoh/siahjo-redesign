/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F3F8F5',
          100: '#E3EEE8',
          200: '#C6DCCF',
          300: '#9CC2AE',
          400: '#5E9C7E',
          500: '#337A58',
          600: '#26654A',
          700: '#1E5139',
          800: '#173F2D',
          900: '#0F2A1E',
          950: '#0A1D14',
        },
        ink: '#14201A',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15,42,30,.04), 0 8px 24px -8px rgba(15,42,30,.10)',
        lift: '0 2px 4px rgba(15,42,30,.05), 0 20px 40px -16px rgba(15,42,30,.22)',
      },
    },
  },
  plugins: [],
}
