/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF7F0",
        beige: {
          DEFAULT: "#EFE6D8",
          light: "#F6F0E6",
          dark: "#DCCBAE",
        },
        gold: {
          DEFAULT: "#B99348",
          light: "#D9BC7C",
          dark: "#8C6D2F",
        },
        burgundy: {
          DEFAULT: "#6E1F2B",
          light: "#8C2E3C",
          dark: "#4A1420",
        },
        charcoal: "#3A2E26",
      },
      fontFamily: {
        display: ["var(--font-script)", "cursive"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        body: ["var(--font-body)", "Georgia", "serif"],
      },
      boxShadow: {
        luxury: "0 20px 60px -15px rgba(58, 46, 38, 0.35)",
        card: "0 10px 30px -8px rgba(110, 31, 43, 0.15)",
      },
      backgroundImage: {
        "gold-line":
          "linear-gradient(90deg, transparent, #B99348, transparent)",
      },
      animation: {
        shimmer: "shimmer 2.5s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { opacity: 0.6 },
          "50%": { opacity: 1 },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
