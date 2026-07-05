import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#062B4F",
          50: "#EAF1F8",
          100: "#CFE0EF",
          200: "#9FC1DF",
          300: "#5E96C6",
          400: "#2C6BA3",
          500: "#124A7C",
          600: "#0C3A64",
          700: "#062B4F",
          800: "#041F3A",
          900: "#021425",
          950: "#010B15"
        },
        brand: {
          DEFAULT: "#18A558",
          50: "#E8F8EF",
          100: "#C9EFDA",
          200: "#93DFB5",
          300: "#5CCB8F",
          400: "#2FB86F",
          500: "#18A558",
          600: "#128547",
          700: "#0D6636",
          800: "#094726",
          900: "#052D18"
        },
        electric: {
          DEFAULT: "#0EA5E9",
          light: "#38BDF8",
          dark: "#0284C7"
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#E3C558",
          dark: "#9A7B1A"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        arabic: ["var(--font-cairo)", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #010B15 0%, #062B4F 45%, #0C3A64 100%)",
        "cta-gradient":
          "linear-gradient(120deg, #062B4F 0%, #0D6636 100%)"
      },
      boxShadow: {
        card: "0 4px 24px -6px rgba(6, 43, 79, 0.12)",
        "card-hover": "0 16px 40px -8px rgba(6, 43, 79, 0.22)"
      },
      keyframes: {
        "pulse-slow": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.7" }
        }
      },
      animation: {
        "pulse-slow": "pulse-slow 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
