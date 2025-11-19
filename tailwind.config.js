/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gopay': {
          500: '#00AA13',
          600: '#008C0F',
          700: '#006B0B',
        }
      },
    },
  },
  plugins: [],
}