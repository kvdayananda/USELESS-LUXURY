/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F4F0E8",
        primary: "#171713",
        accent: "#73765B",
        brass: "#B69A65",
        surface: "#FFFFFF",
        border: "#D9D2C5",
        muted: "#858477",
        "dark-surface": "#25251F",

        /* Palette-aligned aliases for existing sections until Phase 4+ */
        obsidian: {
          DEFAULT: "#25251F",
          light: "#171713",
          elevated: "#2F2F28",
          border: "#D9D2C5",
        },
        ivory: {
          DEFAULT: "#F4F0E8",
          soft: "#FFFFFF",
          muted: "#D9D2C5",
          dim: "#858477",
        },
        champagne: {
          DEFAULT: "#B69A65",
          light: "#C9B07F",
          dark: "#967C4B",
        },
        lime: {
          DEFAULT: "#73765B",
          muted: "#5E614A",
        },
      },
      fontFamily: {
        sans: ['"Manrope"', "system-ui", "sans-serif"],
        display: ['"Manrope"', "system-ui", "sans-serif"],
        mono: ['"Manrope"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.18em",
        widest: "0.24em",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
