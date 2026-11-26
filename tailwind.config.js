/** @type {import('tailwindcss').Config} */
// Colours below read CSS variables (see src/index.css) so the site can switch
// between dark/light mode and different accent colours at runtime.
const v = (name) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3490DC',
        secondary: '#FFC312',
        tertiary: '#FF6384',
        quaternary: '#36A2EB',
        quinary: '#78C679',
        senary: '#F79F1F',
        septenary: '#C70039',
        cyenH: v('--accent'),
        ink: v('--ink'),
        cyenPrimary: '#92E3A9',
        cyenSecondary: '#75B687',
        white: v('--fg'),
        zinc: {
          300: v('--z-300'),
          400: v('--z-400'),
          500: v('--z-500'),
          600: v('--z-600'),
          800: v('--z-800'),
          900: v('--z-900'),
        },
      }
    },
  },
  plugins: [],
}
