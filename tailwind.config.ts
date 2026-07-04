import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#000000",
        ivory: "#ffffff",
        ash: "#9a9a9a",
        mist: "#bdbdbd",
        iris: "#8052ff",
        saffron: "#ffb829",
        verdant: "#15846e",
      },
      fontFamily: {
        display: ["Inter", "Assistant", "Heebo", "ui-sans-serif", "system-ui"],
        body: ["Inter", "Assistant", "Heebo", "ui-sans-serif", "system-ui"],
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.8" },
          "50%": { transform: "scale(1.035)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseVoid: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(128,82,255,0)" },
          "50%": { boxShadow: "0 0 42px rgba(128,82,255,0.26)" },
        },
      },
      animation: {
        "fade-in": "fade-in 700ms ease both",
        "fade-in-slow": "fade-in 1100ms ease both",
        breathe: "breathe 5s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        pulseVoid: "pulseVoid 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
