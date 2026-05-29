/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#9333ea',
        secondary: '#ec4899'
      }
    },
  },
  plugins: [],
}
