import type { Config } from "tailwindcss";

/** Tokens live in app/globals.css; this maps them onto Tailwind utilities. */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "hsl(var(--void))",
        surface: {
          DEFAULT: "hsl(var(--surface))",
          raised: "hsl(var(--surface-raised))",
        },
        edge: "hsl(var(--border))",
        nebula: {
          DEFAULT: "hsl(var(--nebula))",
          dim: "hsl(var(--nebula-dim))",
          text: "hsl(var(--nebula-text))",
        },
        ion: "hsl(var(--ion))",
        plasma: "hsl(var(--plasma))",
        ink: {
          DEFAULT: "hsl(var(--text))",
          muted: "hsl(var(--text-muted))",
          faint: "hsl(var(--text-faint))",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "step--1": "var(--step--1)",
        "step-0": "var(--step-0)",
        "step-1": "var(--step-1)",
        "step-2": "var(--step-2)",
        "step-3": "var(--step-3)",
        "step-4": "var(--step-4)",
        "step-5": "var(--step-5)",
      },
      spacing: {
        // Single source of truth for the fixed navbar height.
        nav: "var(--nav-h)",
      },
      transitionTimingFunction: {
        "out-soft": "var(--ease-out-soft)",
      },
      animation: {
        "navbar-pulse": "navbar-pulse 3s ease-in-out infinite",
        orbit: "orbit var(--orbit-period, 60s) linear infinite",
        "orbit-reverse": "orbit var(--orbit-period, 60s) linear infinite reverse",
        beacon: "beacon 2.4s ease-out infinite",
      },
      keyframes: {
        "navbar-pulse": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },
        orbit: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        beacon: {
          "0%": { transform: "scale(1)", opacity: "0.7" },
          "100%": { transform: "scale(3)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
