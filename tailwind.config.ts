import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        primary: "#19C37D",
        accent: "#A8E063"
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
        display: ["var(--font-sora)", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(25,195,125,.14)"
      }
    }
  },
  plugins: []
};

export default config;
