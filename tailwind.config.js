/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: { glow: "0 8px 30px rgba(16,185,129,0.12)" },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg,#10B981 0%,#0EA5E9 50%,#F97316 100%)",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        vibrant: {
          primary: "#10B981",
          "primary-focus": "#059669",
          "primary-content": "#ffffff",
          secondary: "#0EA5E9",
          accent: "#F97316",
          neutral: "#1E293B",
          "base-100": "#ffffff",
          "base-200": "#f9fafb",
          "base-300": "#e5e7eb",
        },
      },
    ],
  },
};
