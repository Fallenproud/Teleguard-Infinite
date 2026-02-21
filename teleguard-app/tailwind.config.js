/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#2bcdee", // TeleGuard Cyan
        "primary-blue": "#136dec", // Electric Blue variant
        "background-light": "#f6f8f8",
        "background-dark": "#101f22", // Main dark background
        "background-darker": "#0a0e14", // Deep dark
        "vault-gray": "#1a2b2e",
        "vault-border": "rgba(43, 205, 238, 0.1)",
        "surface-dark": "#101822",
        "secure-green": "#10b981",
        "warning-red": "#ef4444",
        "card-dark": "rgba(16, 31, 34, 0.6)",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "mono": ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
