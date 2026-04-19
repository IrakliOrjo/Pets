import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        terracotta: "#C36A41",
        sage: "#829474",
        sunny: "#F8D677",
        cream: "#FAF7F2",
        bark: "#4A3B33",
        primary: "#C36A41",
        secondary: "#829474",
        accent: "#F8D677",
        background: "#FAF7F2",
        "on-background": "#4A3B33",
        "sunny-dark": "#B28E2E",
      },
      borderRadius: {
        DEFAULT: "1.5rem",
        lg: "2.5rem",
        xl: "4rem",
      },
      fontFamily: {
        headline: ["var(--font-quicksand)", "sans-serif"],
        body: ["var(--font-quicksand)", "sans-serif"],
        handwritten: ["var(--font-caveat)", "cursive"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [forms],
};

export default config;
