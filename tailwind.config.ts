import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./lib/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        p5: {
          red: "#E60012",
          black: "#0B0B0C",
          white: "#F3F3F1",
          grey: "#8F979C",
          paper: "#E9E9E6",
        },
        // 兼容旧类名，统一指向 P5 色板
        canvas: "#0B0B0C",
        surface: "#0B0B0C",
        "surface-muted": "#151517",
        ink: "#0B0B0C",
        "ink-soft": "#8F979C",
        line: "#8F979C",
        accent: "#E60012",
        "accent-strong": "#E60012",
        "accent-soft": "#F3F3F1",
        "accent-alt": "#8F979C",
        white: "#F3F3F1",
        black: "#0B0B0C",
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
        display: ["var(--font-display)"],
        serif: ["var(--font-serif)"],
      },
      boxShadow: {
        hard: "8px 8px 0 0 #0B0B0C",
        "hard-sm": "4px 4px 0 0 #0B0B0C",
        "hard-red": "8px 8px 0 0 #E60012",
        "hard-white": "8px 8px 0 0 #F3F3F1",
      },
      maxWidth: {
        page: "78rem",
      },
      keyframes: {
        "p5-jitter": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "25%": { transform: "translate3d(-1px, 1px, 0)" },
          "50%": { transform: "translate3d(1px, -1px, 0)" },
          "75%": { transform: "translate3d(-1px, -1px, 0)" },
        },
        "p5-pulse": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.95" },
        },
        "p5-scan": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        "p5-jitter": "p5-jitter 220ms steps(2, end) infinite",
        "p5-pulse": "p5-pulse 3.4s ease-in-out infinite",
        "p5-scan": "p5-scan 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
