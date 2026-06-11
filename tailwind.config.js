/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1417",
        surface: "#101D22",
        raised: "#15252B",
        line: "rgba(236,244,242,0.08)",
        fog: "#ECF4F2",
        muted: "#8FA8A4",
        copper: "#E89B5A",
        mint: "#6FE3C1",
      },
      fontFamily: {
        display: ["var(--font-syne)"],
        body: ["var(--font-manrope)"],
        mono: ["var(--font-jetbrains)"],
      },
    },
  },
  plugins: [],
};
