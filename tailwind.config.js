
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#176B50",
        secondary: "#123D35",
        accent: "#D1FAE5",
      },
    },
  },
  plugins: [],
};
