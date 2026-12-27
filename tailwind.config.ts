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
      // 字級一律 rem：讀者調大瀏覽器字體時會跟著放大。括號為手機／桌機的實際大小
      fontSize: {
        meta: "0.8236rem", // 14 / 15.6
        label: "0.8824rem", // 15 / 16.8
        copy: "0.9412rem", // 16 / 17.9
        lead: "1.0588rem", // 18 / 20
        title: "1.2353rem", // 21 / 23.5
        head: "1.4118rem", // 24 / 27
        show: "1.7059rem", // 29 / 32
        big: "2.3529rem", // 40 / 45
        huge: "3.8824rem", // 66 / 74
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
