import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          400: "#ff8a50",
          500: "#ff6b35",
          600: "#ff5a2e",
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #ff6b35 0%, #ff8a50 100%)",
        "gradient-dark":
          "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
