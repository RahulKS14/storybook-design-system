/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./.storybook/**/*.{js,jsx}",
  ],
  theme: { extend: {} },
  plugins: [],
};
