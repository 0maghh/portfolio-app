import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#050816",
        foreground: "#e4e4e7",
        accent: "#22d3ee"
      },
      boxShadow: {
        glow: "0 0 40px rgba(56, 189, 248, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;

