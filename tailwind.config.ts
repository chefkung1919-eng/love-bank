import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#0B0C10",
          light: "#1F2833",
        },
        espresso: {
          DEFAULT: "#4B3832",
          dark: "#3B2F2F",
          light: "#854442",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F3E5AB",
          dark: "#AA8C2C",
        },
        ivory: {
          DEFAULT: "#FFFFF0",
          dark: "#F8F8FF",
        },
      },
      fontFamily: {
        serif: ['"Pridi"', '"Cormorant Garamond"', 'serif'],
        sans: ['"Inter"', '"Sarabun"', 'sans-serif'],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
