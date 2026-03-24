/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'azul-profundo': '#174992',
        primary: '#174992',
        blue: {
          50: '#ffffff',
          100: '#d1d8e6',
          200: '#a3b4cc',
          300: '#7590b3',
          400: '#4a6c99',
          500: '#174992',
          600: '#174992',
          700: '#174992',
          800: '#174992',
          900: '#174992',
        },
      },
    },
  },
  plugins: [],
}