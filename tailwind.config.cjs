/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0a0f16",
          800: "#111826",
          700: "#192233",
          600: "#202c3f"
        },
        neon: {
          500: "#4aa8ff",
          600: "#2f86d7",
          700: "#1f5fa3",
          300: "#86c7ff"
        },
        slate: {
          50: "#f5f7fb",
          100: "#e8edf4",
          200: "#cfd8e6",
          300: "#a6b3c7",
          400: "#7d8ba2",
          500: "#576377",
          600: "#3e485a",
          700: "#2a3342",
          800: "#1b2231",
          900: "#121826"
        }
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 28px rgba(74, 168, 255, 0.35)",
        card: "0 22px 60px rgba(4, 8, 14, 0.6)"
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(circle at top left, rgba(79, 131, 255, 0.18), transparent 50%), radial-gradient(circle at 20% 40%, rgba(110, 168, 255, 0.12), transparent 45%)"
      }
    }
  },
  plugins: []
};
