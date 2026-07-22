import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", lg: "2rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        // Dark premium neutral scale (near-black with subtle blue undertone)
        ink: {
          950: "#05060a",
          900: "#080a11",
          850: "#0b0e17",
          800: "#0f131f",
          700: "#161b2b",
          600: "#1f2637",
          500: "#2b3346",
        },
        line: "rgba(255,255,255,0.08)",
        "line-strong": "rgba(255,255,255,0.14)",
        // Brand accents derived from portfolio (teal + deep blue + emerald)
        brand: {
          DEFAULT: "#37d6c3",
          50: "#e8fffb",
          100: "#c6fff5",
          200: "#8ff5e6",
          300: "#57e6d3",
          400: "#37d6c3",
          500: "#18b6a4",
          600: "#0e8f82",
          700: "#0d6f66",
        },
        royal: {
          DEFAULT: "#4a7dff",
          400: "#6b93ff",
          500: "#4a7dff",
          600: "#2f5fe0",
        },
        emerald2: "#3ddc84",
        muted: {
          DEFAULT: "rgba(233,238,248,0.62)",
          soft: "rgba(233,238,248,0.42)",
        },
        fg: "#eef2fb",
      },
      fontFamily: {
        sans: ["var(--font-tajawal)", "system-ui", "sans-serif"],
        latin: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(55,214,195,0.18), 0 0 40px -8px rgba(55,214,195,0.35)",
        "glow-royal": "0 0 60px -12px rgba(74,125,255,0.45)",
        card: "0 24px 60px -24px rgba(0,0,0,0.7)",
        "card-hover": "0 40px 90px -30px rgba(0,0,0,0.85)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(5,6,10,0.8) 70%, #05060a)",
        "brand-gradient":
          "linear-gradient(120deg, #37d6c3 0%, #4a7dff 55%, #3ddc84 100%)",
        "radial-glow":
          "radial-gradient(60% 60% at 50% 0%, rgba(55,214,195,0.16) 0%, rgba(74,125,255,0.08) 40%, transparent 75%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        "pulse-glow": {
          "0%,100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
