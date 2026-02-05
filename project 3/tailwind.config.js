/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Crimson Text', 'Georgia', 'serif'],
        body: ['Lora', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FDFCFB',
          100: '#FAF7F2',
          200: '#F5EFE7',
          300: '#E8DFD2',
        },
        burgundy: {
          500: '#8B4257',
          600: '#8B1538',
          700: '#6F1129',
          800: '#5A0E21',
        },
        rose: {
          50: '#FFF5F7',
          100: '#FDE4E9',
          200: '#FBD4DD',
        },
        warmGray: {
          700: '#3A3A3A',
          600: '#555555',
          500: '#6B6B6B',
          400: '#8B8B8B',
          300: '#AFAFAF',
        },
      },
    },
  },
  plugins: [],
};
