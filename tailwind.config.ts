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
        brand: {
          blue: "#1D4ED8",
          blueDark: "#14327A",
          blueSoft: "#DCE6FD",
          blueTint: "#EEF3FF",
          yellow: "#FFC72C",
          yellowSoft: "#FFF4CC",
          ink: "#14213D",
          muted: "#4A5878",
          paper: "#F8FAFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-be-vietnam-pro)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        cartoon: "5px 5px 0px #14213D",
        "cartoon-lg": "8px 8px 0px #14213D",
        "cartoon-sm": "3px 3px 0px #14213D",
        "cartoon-blue": "6px 6px 0px #1D4ED8",
      },
    },
  },
  plugins: [],
};

export default config;
