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
          DEFAULT: '#0052FF',
          '50': '#E6EEFF',
          '100': '#CCDEFF',
          '200': '#99BDFF',
          '300': '#669BFF',
          '400': '#337AFF',
          '500': '#0052FF',
          '600': '#0042CC',
          '700': '#003199',
          '800': '#002166',
          '900': '#001033',
        },
        secondary: '#4B5563',
        light: '#F9FAFB',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
