/** @type {import('tailwindcss').Config} */

// Reads color values from CSS custom properties (set at runtime in
// app/layout.js from data/invitationData.js) so Tailwind's opacity
// modifiers (e.g. text-burgundy/70) keep working while the actual
// colors stay fully config-driven.
function withOpacityValue(variable) {
  return ({ opacityValue }) => {
    if (opacityValue === undefined) {
      return `rgb(var(${variable}))`;
    }
    return `rgb(var(${variable}) / ${opacityValue})`;
  };
}

module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: withOpacityValue("--color-ivory"),
        beige: {
          DEFAULT: withOpacityValue("--color-beige"),
          light: withOpacityValue("--color-beige-light"),
          dark: withOpacityValue("--color-beige-dark"),
        },
        gold: {
          DEFAULT: withOpacityValue("--color-gold"),
          light: withOpacityValue("--color-gold-light"),
          dark: withOpacityValue("--color-gold-dark"),
        },
        burgundy: {
          DEFAULT: withOpacityValue("--color-burgundy"),
          light: withOpacityValue("--color-burgundy-light"),
          dark: withOpacityValue("--color-burgundy-dark"),
        },
        charcoal: withOpacityValue("--color-charcoal"),
      },
      fontFamily: {
        display: ["var(--font-script)", "cursive"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        body: ["var(--font-body)", "Georgia", "serif"],
      },
      boxShadow: {
        luxury: "0 20px 60px -15px rgb(var(--color-charcoal) / 0.35)",
        card: "0 10px 30px -8px rgb(var(--color-burgundy) / 0.15)",
      },
      backgroundImage: {
        "gold-line":
          "linear-gradient(90deg, transparent, rgb(var(--color-gold)), transparent)",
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
