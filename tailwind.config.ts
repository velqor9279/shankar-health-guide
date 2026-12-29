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
        bg: "#FBFBF7",
        surface: "#FFFFFF",
        surfaceBorder: "#E5E9E4",
        primary: "#1B5E3C",
        textDark: "#1A2421",
        textMuted: "#4B5B54",
        gold: "#C9A227",
        waGreen: "#25D366",
        waGreenHover: "#1FB858",
      },
      fontFamily: {
        sans: ['var(--font-en)', 'sans-serif'],
        hindi: ['var(--font-hi)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
