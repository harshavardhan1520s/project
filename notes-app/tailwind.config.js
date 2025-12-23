/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#0d6cf2",
        "background-light": "#f5f7f8",
        "background-dark": "#101722",
        "surface-light": "#ffffff",
        "surface-dark": "#1e2732",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"]
      },
      borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "2xl": "1rem", "full": "9999px"},
      boxShadow: {
          'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
          'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
          'fab': '0 10px 15px -3px rgba(13, 108, 242, 0.4), 0 4px 6px -4px rgba(13, 108, 242, 0.2)',
      }
    },
  },
  plugins: [],
}