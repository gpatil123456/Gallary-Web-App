/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",          // Vite main html
    "./src/**/*.{js,jsx,ts,tsx}"  // All JS/TS/JSX/TSX files in src
  ],
  theme: {
    extend: {}, // extend default Tailwind styles if needed
  },
  plugins: [],
};
