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
        paper: {
          DEFAULT: "#f3f0e7",
          2: "#e8e3d6",
        },
        ink: {
          DEFAULT: "#121212",
          2: "#55524b",
        },
        brand: "#3a1fff",
        hot: "#ff5b2e",
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
          hover: "var(--card-hover)",
        },
        border: "var(--border)",
        accent: {
          primary: "#3a1fff",
          secondary: "#ff5b2e",
          tertiary: "#121212",
        },
      },
      fontFamily: {
        sans: ["var(--font-display)", "Helvetica Neue", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Menlo", "monospace"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(.7, 0, .2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
