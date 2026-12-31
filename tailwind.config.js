/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Kanit', 'sans-serif'],
        heading: ['Kanit', 'sans-serif'],
      },
      colors: {
        obsidian: '#0C0C0C',
        mist: '#D7E2EA',
        slateStart: '#646973',
        slateEnd: '#BBCCD7',
      },
    },
  },
  plugins: [],
};
