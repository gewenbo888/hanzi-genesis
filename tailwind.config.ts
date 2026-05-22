import type { Config } from "tailwindcss";

// Ancient-manuscript on ink: warm black, parchment text, cinnabar seal-red, bronze, jade.
const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg:        "#0c0a08",
        "bg-2":    "#110e0b",
        surface:   "#17130e",
        "surface-2": "#211b14",
        line:      "#2b231a",
        "line-2":  "#3a2f22",
        bone:      "#ece3d0",   // parchment / text
        "bone-2":  "#d8cdb5",
        dim:       "#9d9079",
        mute:      "#6b6050",
        cinnabar:  "#cf4a3c",   // seal red 印泥
        "cinnabar-2": "#e57163",
        bronze:    "#b8924f",   // 金文 bronze
        "bronze-2":"#d8b878",
        jade:      "#7faa8f",   // 青玉
        "jade-2":  "#a6c8b1",
        indigo:    "#8094c6",   // 青
        "indigo-2":"#aab6dd",
        // accent alias used by "bone" accent key
        "bone-hi": "#efe7d4",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Noto Serif SC"', "Georgia", "serif"],
        body:    ['"Spectral"', '"Noto Serif SC"', "Georgia", "serif"],
        brush:   ['"Ma Shan Zheng"', '"Noto Serif SC"', "cursive"],
        mono:    ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh:        ['"Noto Serif SC"', "Georgia", "serif"],
        zhDisplay: ['"Ma Shan Zheng"', '"Noto Serif SC"', "serif"],
      },
      letterSpacing: { wideish: "0.04em" },
      animation: {
        "ink-pulse": "inkPulse 5s ease-in-out infinite",
        "rise": "rise 1s ease-out both",
      },
      keyframes: {
        inkPulse: { "0%,100%": { opacity: ".45" }, "50%": { opacity: "1" } },
        rise: { "0%": { opacity: "0", transform: "translateY(12px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
      },
    },
  },
  plugins: [],
};
export default config;
