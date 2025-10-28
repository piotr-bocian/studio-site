/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class",
    content: [
      "./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}",
    ],
    theme: {
      extend: {
        fontFamily: {
          sans: ["Montserrat", "ui-sans-serif", "system-ui"],
        },
        colors: {
          brand: {
            50: "#eef2ff",
            100: "#e0e7ff",
            200: "#c7d2fe",
            500: "#6366f1",
            600: "#5458e4",
            700: "#4338ca",
          },
        },
      },
    },
    plugins: [
      require("@tailwindcss/forms"),
      require("@tailwindcss/typography"),
    ],
  };
  