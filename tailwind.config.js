/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./public/index.html",
  ],
  darkMode: 'class', // class toggling
  theme: {
    extend: {
      colors: {
        'accent': '#6C8CF5',
      }
    },
  },
  plugins: [],
}
