/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
      },
      colors: {
        accent: {
          400: "#a3e635",
          500: "#84cc16",
          600: "#65a30d",
        },
      },
      backgroundImage: {
        "diagonal-lime": "linear-gradient(135deg, #a3e635 0%, #65a30d 100%)",
      },
    },
  },
  plugins: [],
};
