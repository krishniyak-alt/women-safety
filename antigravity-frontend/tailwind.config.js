/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0D1F2D',
        accent: '#E63946',
        safe: '#2EC4B6',
        surface: '#F4F1DE',
        'primary-80': 'rgba(13,31,45,0.80)',
        'primary-40': 'rgba(13,31,45,0.40)',
        'accent-glow': 'rgba(230,57,70,0.35)',
        'safe-glow': 'rgba(46,196,182,0.30)',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
