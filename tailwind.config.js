/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#08266F",
          alt: "#062B78",
          deep: "#0B1736",
        },
        gold: {
          DEFAULT: "#FFC400",
          dark: "#F7B500",
        },
        light: "#F6F9FF",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 24px -12px rgba(8, 38, 111, 0.18)",
        card: "0 10px 30px -16px rgba(11, 23, 54, 0.16)",
        "card-hover": "0 18px 40px -18px rgba(8, 38, 111, 0.28)",
        header: "0 4px 18px -10px rgba(11, 23, 54, 0.22)",
      },
      borderRadius: {
        card: "20px",
      },
      maxWidth: {
        container: "1280px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};
