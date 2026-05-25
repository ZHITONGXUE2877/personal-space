/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff1f0',
          100: '#ffe4e1',
          400: '#ff5c4d',
          500: '#ff3b2f',
          600: '#e82d22',
        },
      },
    },
  },
  plugins: [],
}

