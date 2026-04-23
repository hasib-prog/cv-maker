/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/context/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        mist: "#f8fafc",
        coral: "#ff6b57",
        teal: "#0f766e",
        sand: "#f4e7d3"
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["'Trebuchet MS'", "sans-serif"]
      },
      boxShadow: {
        card: "0 20px 50px rgba(15, 23, 42, 0.12)"
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top left, rgba(255, 107, 87, 0.25), transparent 35%), linear-gradient(135deg, #fffaf5 0%, #f3fbfa 55%, #eef6ff 100%)"
      }
    }
  },
  plugins: []
};
