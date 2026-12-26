import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        "2xl": "1320px",
      },
    },
    extend: {
      colors: {
        cream: "#FAF3E6",
        sand: "#F3E8D4",
        card: "#FFFDF9",
        espresso: {
          DEFAULT: "#543D29",
          dark: "#3D2B1B",
        },
        caramel: {
          DEFAULT: "#CBA57A",
          dark: "#B58C5E",
        },
        taupe: "#8E755B",
        border: "#E8DEC8",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
