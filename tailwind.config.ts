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
          black: "#080B14",
          surface: "#0D1221",
          card: "#171C32",
          cardHover: "#1E2440",
          border: "#342E5E",
          text: "#F4F7FF",
          muted: "#A3B0CC",
          subtle: "#6E7B99",
          purple: "#8B5CF6",
          purpleLight: "#A78BFA",
          purpleDeep: "#261852",
          cyan: "#38E8C6",
          mint: "#45E68D",
          accent: "#38E8C6",
          accentHover: "#5CF2D6",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        display: ["var(--font-saira-condensed)", "Impact", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 36px -8px rgba(56, 232, 198, 0.35)",
        "glow-purple": "0 0 42px -10px rgba(139, 92, 246, 0.4)",
        "glow-mint": "0 0 36px -8px rgba(69, 230, 141, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
