import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0A08",
        surface: "#16140F",
        raised: "#1D1A13",
        line: "#2A2620",
        gold: {
          DEFAULT: "#C9A24B",
          bright: "#E8C97A",
          dim: "#8A7134",
        },
        ivory: "#EDE7D9",
        muted: "#9C9484",
        crimson: "#7A1F2B",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      backgroundImage: {
        "cross-fade":
          "linear-gradient(135deg, rgba(201,162,75,0.08) 0%, rgba(201,162,75,0) 40%)",
      },
    },
  },
  plugins: [],
};
export default config;
