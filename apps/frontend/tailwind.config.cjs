/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#F4F7F5",
        foreground: "#022c22",
        accent: "#15803d",
        "muted-foreground": "#64748b",
        "card-bg": "#ffffff",
        "card-border": "#e2e8f0",
        link: "#15803d",
        success: "#15803d",
        warning: "#d97706",
        error: "#dc2626",
        info: "#0284c7",
        primary: {
          DEFAULT: "#15803d",
          foreground: "#F4F7F5",
        }
      },
    },
  },
  plugins: [],
};