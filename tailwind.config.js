/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "6%",
        sm: "4%",
      },
    },
    extend: {
      colors: {
        void: "#0f0209",
        panel: "#1d1040",
        curtain: "#930075",
        neon: {
          cyan: "#16b6d4",
          ice: "#8be9ff",
          pink: "#f205ae",
          blush: "#ffc2fd",
          gold: "#ffc043",
        },
      },
      fontFamily: {
        arcade: ["var(--font-arcade)", "monospace"],
        osd: ["var(--font-osd)", "monospace"],
        outrun: ["var(--font-outrun)", "sans-serif"],
        terminal: ["var(--font-terminal)", "monospace"],
        neon: ["var(--font-neon)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
