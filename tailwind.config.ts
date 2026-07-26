import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#EDEAE2",
        surface: "#FBFAF7",
        card: "#FFFFFF",
        border: "#E3E0D8",
        "border-soft": "#ECEAE3",
        "border-input": "#DAD7CE",
        ink: "#16181D",
        muted: "#565B66",
        faint: "#8A8F99",
        primary: "#3654E0",
        "primary-hover": "#2A42B8",
        "primary-tint": "#EAEDFC",
        success: "#1F9D6B",
        "success-tint": "#E4F5EC",
        "success-border": "#BFE6D2",
        danger: "#D64545",
        "danger-tint": "#FBE6E6",
        warning: "#C98A1B",
        "warning-tint": "#FBF0DC",
        purple: "#7B4FE0",
        "purple-tint": "#F1EBFC",
        sidebar: "#14161F",
        "sidebar-active": "#242A44",
        "sidebar-active-fg": "#7C93FF",
        "sidebar-fg": "#9498A6",
        "sidebar-muted": "#8A8FA6",
        "sidebar-border": "#262A38",
        "sidebar-avatar": "#2A2E3D",
        "neutral-pill": "#F1EFEA",
        "neutral-pill-fg": "#565B66",
      },
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      borderRadius: {
        card: "16px",
        panel: "14px",
        control: "9px",
      },
    },
  },
  plugins: [],
};

export default config;
