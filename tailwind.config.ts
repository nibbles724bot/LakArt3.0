import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#1C2422",
        },
        paper: {
          DEFAULT: "#F4F5F0",
        },
        cinnabar: {
          DEFAULT: "#A5342A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-han)", "serif"],
        han: ["var(--font-han)", "Songti TC", "PMingLiU", "serif"],
        cursive: ["var(--font-kai)", "Kaiti TC", "DFKai-SB", "serif"],
        semi: ["var(--font-kai)", "Kaiti TC", "DFKai-SB", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
