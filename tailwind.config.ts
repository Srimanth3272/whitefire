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
        obsidian: {
          DEFAULT: "#070605",
          950: "#050404",
          900: "#0a0806",
          850: "#0e0b08",
          800: "#14100c",
          700: "#1c1610",
          600: "#282018",
        },
        gold: {
          50: "#fbf5ea",
          100: "#f2e2c4",
          200: "#e8cca0",
          300: "#deb77a",
          400: "#c9a063",
          500: "#b0864a",
          600: "#8c6936",
          700: "#6a4e26",
        },
        ivory: {
          DEFAULT: "#f6efe4",
          muted: "#bfb19e",
          dim: "#867867",
          subtle: "#5c5246",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #edd5ad 0%, #c9a063 52%, #9e773c 100%)",
        "gold-gradient-hover": "linear-gradient(135deg, #f5e2c1 0%, #d4ac6e 52%, #b08749 100%)",
        "obsidian-radial":
          "radial-gradient(ellipse 68% 58% at 56% 36%, rgba(120, 78, 34, 0.24) 0%, rgba(28, 20, 12, 0.16) 44%, rgba(7, 6, 5, 0) 78%)",
        "aurelia-radial":
          "radial-gradient(ellipse 65% 58% at 50% 42%, rgba(92, 96, 108, 0.24) 0%, rgba(38, 32, 24, 0.16) 46%, rgba(7, 6, 5, 0.96) 82%)",
        "card-glow":
          "radial-gradient(circle at 80% 0%, rgba(201, 160, 99, 0.11) 0%, rgba(14, 11, 8, 0) 60%)",
      },
      boxShadow: {
        luxury: "0 24px 60px -20px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(215, 180, 126, 0.14)",
        "gold-glow": "0 8px 28px -6px rgba(201, 160, 99, 0.42)",
        "gold-pill": "0 10px 30px -8px rgba(201, 160, 99, 0.45), inset 0 1px 0 rgba(255, 248, 230, 0.45)",
      },
      borderRadius: {
        "2xl": "1.125rem",
        "3xl": "1.5rem",
      },
      animation: {
        "sparkle-slow": "sparkle 5s ease-in-out infinite",
        "float-subtle": "floatSubtle 7s ease-in-out infinite",
        shimmer: "shimmer 2.8s linear infinite",
      },
      keyframes: {
        sparkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(0.8)" },
          "50%": { opacity: "0.95", transform: "scale(1.18)" },
        },
        floatSubtle: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
