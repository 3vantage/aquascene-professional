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
        'aqua-primary': '#2D5A3D',
        'aqua-secondary': '#4A7C59',
        'aqua-accent': '#DE521D',
        'aqua-light': '#F8FBF9',
        'aqua-dark': '#1F3F2A',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'source': ['Source Sans Pro', 'sans-serif'],
      },
    },
  },
  plugins: [],
}