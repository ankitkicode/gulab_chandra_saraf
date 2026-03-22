/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-gold': '#D4AF37',
        'brand-gold-dark': '#C5A059',
        'brand-cream': '#FFFDD0',
        'brand-brown': '#3B2F2F',
        'brand-brown-light': '#5A4646',
        'brand-offwhite': '#FAFAFA',
      },
      fontFamily: {
        'serif': ['"Playfair Display"', 'serif'],
        'sans': ['Lato', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
