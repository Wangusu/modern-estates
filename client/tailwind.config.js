/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A961',
          light: '#D9BE7E',
          dark: '#A88A45',
        },
        charcoal: {
          DEFAULT: '#3A3A3A',
          light: '#4A4A4A',
          dark: '#2A2A2A',
        },
        cream: {
          DEFAULT: '#F5F1E8',
          dark: '#EAE4D5',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.2em',
      },
    },
  },
  plugins: [],
};