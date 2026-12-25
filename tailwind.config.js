/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base:   "#081428",   // dark blue page background (darker, still clearly blue)
        panel:  "#0f1d3a",   // card background
        edge:   "#243a61",   // subtle borders
        ink:    "#eaf1fb",   // primary text
        muted:  "#a3b5d4",   // secondary text
        faint:  "#6f83a8",   // tertiary text
        accent: "#37dbf0",   // cyan primary accent
        accent2:"#4f8cf7",   // blue secondary accent
      },
      fontFamily: {
        display: ["Archivo", "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      maxWidth: { content: "1150px" },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%":     { transform: "translateY(-10px)" },
        },
        gridpan: {
          "0%":   { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "60px 60px" },
        },
        scan: {
          "0%":   { transform: "translateY(-120%)", opacity: "0" },
          "15%":  { opacity: "0.9" },
          "85%":  { opacity: "0.9" },
          "100%": { transform: "translateY(2200%)", opacity: "0" },
        },
        glowpulse: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(55,219,240,0.45)" },
          "70%":     { boxShadow: "0 0 0 14px rgba(55,219,240,0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        gridpan: "gridpan 20s linear infinite",
        scan: "scan 4.5s cubic-bezier(0.4,0,0.2,1) infinite",
        glowpulse: "glowpulse 2.6s ease-out infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};
