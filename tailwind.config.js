/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['"Cinzel"', 'serif'],
        amatic: ['"Amatic SC"', 'cursive'],
        lora: ['"Lora"', 'serif'],
      },
      colors: {
        'turquoise': {
          light: '#71f4e8',
          DEFAULT: '#40E0D0', 
          dark: '#008b8b',
        },
      },
    },
  },
  plugins: [],
}