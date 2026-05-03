module.exports = {
  darkMode: 'class',
  content: ['./**/*.{html,js}'],
  theme: {
    extend: {
      fontFamily: {
        domine: ["Domine", "serif"],
      },
      animation: {
        rotating: 'rotating 5s linear infinite',
      },
      keyframes: {
        rotating: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}