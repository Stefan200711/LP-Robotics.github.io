/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-blue': '#00B4D8',
        'cyber-dark': '#0077B6',
        'cyber-light': '#90E0EF',
        'robot-gray': '#333333',
        'hologram': 'rgba(0, 255, 255, 0.3)'
      },
      fontFamily: {
        'cyber': ['Orbitron', 'sans-serif'],
        'body': ['Roboto', 'sans-serif']
      },
      backgroundImage: {
        'cyber-gradient': 'linear-gradient(135deg, #00B4D8 0%, #0077B6 100%)'
      }
    },
  },
  plugins: [],
}
