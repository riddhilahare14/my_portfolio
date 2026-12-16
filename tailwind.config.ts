import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "#F5F7FA",
        ink: "#111C33",
        muted: "#566178",
        sky: "#DCF1FF",
        accent: "#A9C9E8",
        royal: "#1B3F9B",
        navy: "#0F2A6B",
        mist: "#E8EFFD",
        line: "#E3E8F0",
      },
      fontFamily: {
        display: ['"Sora Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        script: ["Allura", "cursive"],
      },
      borderRadius: { card: "24px", xl2: "32px" },
      boxShadow: {
        soft: "0 1px 2px rgba(15,42,107,.04), 0 12px 32px -12px rgba(15,42,107,.14)",
        lift: "0 2px 4px rgba(15,42,107,.06), 0 24px 48px -16px rgba(15,42,107,.22)",
      },
    },
  },
  plugins: [],
};
export default config;
