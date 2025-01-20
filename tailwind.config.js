/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#592c82",
        secondary: "#FFFFFF",
        light: "#D1C4E9",
        dark: "#40205b",
        grayish: "#eeeeee",
        success: "#3F9A7A",
        accent: "#EF4444",
        "accent-light": "#FC7171",
      },
    },
  },
  plugins: [],
};
