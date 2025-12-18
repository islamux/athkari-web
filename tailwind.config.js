/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        amiri: ['var(--font-amiri)'],
        cairo: ['var(--font-cairo)'],
        tajawal: ['var(--font-tajawal)'],
      },
    },
  },
  plugins: [require('tailwindcss-rtl')],
}