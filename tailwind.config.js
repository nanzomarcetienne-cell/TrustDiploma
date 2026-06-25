/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0f172a", // Bleu nuit très profond (presque noir)
        primaryLight: "#1e293b", // Bleu gris pour les cartes
        secondary: "#f97316", // Orange vif
        secondaryHover: "#ea580c", // Orange foncé au survol
        accent: "#3b82f6", // Bleu électrique pour les petits détails
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Police moderne et épurée
      }
    },
  },
  plugins: [],
}