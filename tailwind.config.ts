import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563EB",
          light: "#5B87F5",
          dark: "#1D4ED8",
        },
        secondary: {
          DEFAULT: "#7C3AED",
          light: "#9B6BF3",
        },
        accent: {
          DEFAULT: "#06B6D4",
          light: "#3FD4EE",
        },
        ink: {
          DEFAULT: "#05070C",
          900: "#080B12",
          800: "#0C1119",
          700: "#121828",
          600: "#1B2338",
        },
        paper: {
          DEFAULT: "#F6F7FB",
          100: "#FFFFFF",
          200: "#EEF1F8",
          300: "#E2E6F0",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-dark":
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
        "grid-light":
          "linear-gradient(rgba(10,13,20,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(10,13,20,0.045) 1px, transparent 1px)",
        "aurora":
          "radial-gradient(60% 60% at 20% 20%, rgba(37,99,235,0.35), transparent 60%), radial-gradient(50% 50% at 80% 15%, rgba(124,58,237,0.30), transparent 60%), radial-gradient(45% 45% at 60% 85%, rgba(6,182,212,0.25), transparent 60%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(5,7,12,0.28)",
        "glass-sm": "0 2px 12px 0 rgba(5,7,12,0.18)",
        glow: "0 0 0 1px rgba(37,99,235,0.35), 0 0 24px rgba(37,99,235,0.25)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          "0%, 45%": { opacity: "1" },
          "50%, 95%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        blink: "blink 1.1s step-end infinite",
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
    },
  },
  plugins: [],
};
export default config;
