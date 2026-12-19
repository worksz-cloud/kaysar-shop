/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        "on-primary": "rgb(var(--color-on-primary) / <alpha-value>)",
        "primary-container": "rgb(var(--color-primary-container) / <alpha-value>)",
        "on-primary-container": "rgb(var(--color-on-primary-container) / <alpha-value>)",
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        "on-secondary": "rgb(var(--color-on-secondary) / <alpha-value>)",
        "secondary-container": "#FFDADB",
        "on-secondary-container": "#67001B",
        tertiary: "rgb(var(--color-tertiary) / <alpha-value>)",
        "on-tertiary": "#FFFFFF",
        error: "#A8364B",
        "on-error": "#FFFFFF",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        "surface-container-low": "rgb(var(--color-surface-container-low) / <alpha-value>)",
        "surface-container": "rgb(var(--color-surface-container) / <alpha-value>)",
        "surface-container-high": "rgb(var(--color-surface-container-high) / <alpha-value>)",
        "surface-container-highest": "rgb(var(--color-surface-container-highest) / <alpha-value>)",
        "on-surface": "rgb(var(--color-on-surface) / <alpha-value>)",
        "on-surface-variant": "rgb(var(--color-on-surface-variant) / <alpha-value>)",
        outline: "rgb(var(--color-outline) / <alpha-value>)",
        "outline-variant": "rgb(var(--color-outline-variant) / <alpha-value>)",
      },
      borderRadius: {
        sm: "2px",
        DEFAULT: "6px",
        md: "8px",
        lg: "12px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "56px",
        "page-margin": "24px",
      },
      fontFamily: {
        display: ['"Red Hat Text"', "sans-serif"],
        headline: ['"Red Hat Text"', "sans-serif"],
        title: ['"Radio Canada Big"', "sans-serif"],
        body: ['"Radio Canada Big"', "sans-serif"],
        label: ['"Radio Canada Big"', "sans-serif"],
        mono: ['"Source Code Pro"', "monospace"],
      },
      fontSize: {
        "display-lg": [
          "54px",
          {
            lineHeight: "58px",
            letterSpacing: "-1px",
            fontWeight: "700",
          },
        ],
        "display-lg-mobile": [
          "32px",
          {
            lineHeight: "36px",
            letterSpacing: "-0.5px",
            fontWeight: "700",
          },
        ],
        "headline-lg": [
          "34px",
          {
            lineHeight: "40px",
            letterSpacing: "-0.5px",
            fontWeight: "700",
          },
        ],
        "headline-lg-mobile": [
          "26px",
          {
            lineHeight: "32px",
            letterSpacing: "-0.25px",
            fontWeight: "700",
          },
        ],
        "headline-md": [
          "24px",
          {
            lineHeight: "30px",
            letterSpacing: "0px",
            fontWeight: "700",
          },
        ],
        "title-lg": [
          "20px",
          {
            lineHeight: "28px",
            letterSpacing: "0px",
            fontWeight: "600",
          },
        ],
        "title-md": [
          "16px",
          {
            lineHeight: "24px",
            letterSpacing: "0px",
            fontWeight: "600",
          },
        ],
        "body-lg": [
          "16px",
          {
            lineHeight: "24px",
            letterSpacing: "0px",
            fontWeight: "400",
          },
        ],
        "body-md": [
          "14px",
          {
            lineHeight: "20px",
            letterSpacing: "0px",
            fontWeight: "400",
          },
        ],
        "label-lg": [
          "14px",
          {
            lineHeight: "20px",
            letterSpacing: "0.25px",
            fontWeight: "600",
          },
        ],
        "label-sm": [
          "12px",
          {
            lineHeight: "16px",
            letterSpacing: "0.5px",
            fontWeight: "600",
          },
        ],
        "mono-md": [
          "14px",
          {
            lineHeight: "20px",
            letterSpacing: "0px",
            fontWeight: "500",
          },
        ],
      },
      transitionDuration: {
        "state-change": "100ms",
        "surface-enter": "200ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
  plugins: [],
};
