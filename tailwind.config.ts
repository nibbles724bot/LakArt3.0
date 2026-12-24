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
          50: "#1a1410",
          100: "#221a14",
          200: "#2c221b",
          300: "#3a2e25",
        },
        paper: {
          DEFAULT: "#F4F5F0",
          50: "#FBF8F1",
          100: "#F5EFE4",
          200: "#EBE2D1",
          300: "#D9CDB6",
        },
        cinnabar: {
          DEFAULT: "#A5342A",
          dark: "#6B1F18",
          light: "#A8362A",
        },
        teagold: {
          DEFAULT: "#B89968",
          dark: "#8E7148",
          light: "#D4B583",
        },
        smoke: {
          DEFAULT: "#5A4F45",
          light: "#7A6E62",
          dark: "#3A3128",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Noto Serif TC", "serif"],
        serif: ["var(--font-serif)", "Noto Serif TC", "serif"],
        han: ["var(--font-han)", "Noto Serif TC", "serif"],
        seal: ["var(--font-seal)", "ZCOOL XiaoWei", "serif"],
        cursive: ["var(--font-cursive)", "Long Cang", "Ma Shan Zheng", "cursive"],
        semi: ["var(--font-semi)", "Ma Shan Zheng", "Long Cang", "cursive"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        widest: "0.4em",
        ultra: "0.6em",
      },
      animation: {
        "ink-bleed": "inkBleed 2.4s cubic-bezier(.2,.8,.2,1) forwards",
        "vertical-rise": "verticalRise 1.6s cubic-bezier(.16,1,.3,1) forwards",
        "fade-up": "fadeUp 1.2s cubic-bezier(.16,1,.3,1) forwards",
        "shimmer": "shimmer 3s ease-in-out infinite",
        "slow-pan": "slowPan 28s ease-in-out infinite alternate",
      },
      keyframes: {
        inkBleed: {
          "0%": { opacity: "0", filter: "blur(20px)", transform: "scale(1.1)" },
          "100%": { opacity: "1", filter: "blur(0)", transform: "scale(1)" },
        },
        verticalRise: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        slowPan: {
          "0%": { transform: "scale(1.05) translate(0,0)" },
          "100%": { transform: "scale(1.12) translate(-2%,-1%)" },
        },
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.6 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E\")",
        "ink-wash": "radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(14,11,8,0.85) 70%, rgba(14,11,8,1) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
