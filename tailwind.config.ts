import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Emerald-green Islamic-inspired brand palette
        brand: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
          950: "#022c22",
        },
        gold: {
          50: "#faf6e9",
          100: "#f3ead0",
          200: "#e7d3a3",
          300: "#d9bb75",
          400: "#c9a227", // refined antique gold
          500: "#b8860b",
          600: "#9a6f08",
          700: "#7a5806",
        },
        // Deep navy — for spiritual contrast & dark glass surfaces
        navy: {
          400: "#3b5b7a",
          500: "#284b6b",
          600: "#1d3a56",
          700: "#152c42",
          800: "#0f2030",
          900: "#0a1722",
        },
        cream: {
          50: "#fdfcf7",
          100: "#faf6ea",
          200: "#f3ecd6",
        },
        // Warm surface tones
        surface: {
          50: "#fafdfb",
          100: "#f0fdf4",
          200: "#e8f8ed",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Playfair Display", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
      },
      letterSpacing: {
        luxe: "0.22em",
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(6, 78, 59, 0.15)",
        card: "0 1px 3px rgba(0,0,0,0.04), 0 8px 24px -12px rgba(6,78,59,0.1)",
        elevated: "0 8px 32px -8px rgba(6, 78, 59, 0.12), 0 2px 8px -2px rgba(0,0,0,0.04)",
        glow: "0 0 20px -4px rgba(16, 185, 129, 0.25)",
        "glow-lg": "0 0 40px -8px rgba(16, 185, 129, 0.3)",
        "glow-gold": "0 0 20px -4px rgba(212, 175, 55, 0.2)",
        inner: "inset 0 2px 8px rgba(6, 78, 59, 0.06)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-down": {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-down": "fade-down 0.4s ease-out forwards",
        "scale-in": "scale-in 0.4s ease-out forwards",
        "slide-in-right": "slide-in-right 0.5s ease-out forwards",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
