import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "steel-blue": {
          50: "#f6f7f8",
          100: "#ebedf1",
          200: "#ccd2db",
          300: "#adb7c4",
          400: "#6f8196",
          500: "#28384A",
          600: "#243242",
          700: "#1e2a38",
          800: "#18212c",
          900: "#121921",
        }
      },
    },
  },
  plugins: [],
};
export default config;
