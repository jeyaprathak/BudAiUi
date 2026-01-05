export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#ff6a2b",
        dark: "#0b0b0f",
        card: "#15151c",
      },
      backgroundImage: {
        dots: "radial-gradient(#ffffff22 1px, transparent 1px)",
        glow: "linear-gradient(to top, rgba(0,255,255,0.2), transparent)",
      },
    },
  },
  plugins: [],
};
