/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#D4A574',
        secondary: '#2C3E50',
        accent: '#E8C872',
        neutral: '#F5F5F0',
        dark: '#1A1A1A'
      },
      width: {
        '70': '70%',
      }
    },
  },
  plugins: [],
}
