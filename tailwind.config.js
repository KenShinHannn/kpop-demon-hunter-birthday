/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Orbitron", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#070711",
        night: "#0d1022",
        neonPink: "#ff3edb",
        neonCyan: "#28efff",
        demonViolet: "#8c5cff",
        stageGold: "#ffd166"
      },
      boxShadow: {
        neon: "0 0 30px rgba(40, 239, 255, 0.28), 0 0 70px rgba(255, 62, 219, 0.22)"
      }
    }
  },
  plugins: []
};
