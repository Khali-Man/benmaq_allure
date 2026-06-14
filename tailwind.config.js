/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#C9A84C',
        'gold-light': '#E2C87A',
        'gold-pale': '#F5EDD0',
        ivory: '#FAF8F3',
        cream: '#F3EFE6',
        'warm-beige': '#EDE5D8',
        brown: '#5C3D1E',
        'dark-brown': '#2C1A0C',
        'near-black': '#1A1108',
        'text-body': '#4A3728',
        'text-light': '#8A7B6E',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
