import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sheik: {
          black: "#06070A",
          surface: "#0D0F14",
          card: "#13161E",
          border: "#222736",
          text: "#F5F7FA",
          muted: "#9BA3B5",
          subtle: "#677085",
          accent: "#FF5500",
          accentHover: "#FF6E24",
          cyan: "#14B8FF",
          gold: "#EAB308",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(255, 85, 0, 0.35)",
        "glow-cyan": "0 0 40px -10px rgba(20, 184, 255, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
