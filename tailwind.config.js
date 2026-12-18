/** @type {import('tailwindcss').Config} */
// Lesson: a "design system" is just a small set of decisions you reuse everywhere.
// Colours point at CSS variables (see index.css), so light/dark mode is one class swap.
const withVar = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: withVar("paper"),     // page background
        surface: withVar("surface"), // cards
        ink: withVar("ink"),         // main text
        muted: withVar("muted"),     // secondary text
        line: withVar("line"),       // hairline borders
        accent: withVar("accent"),   // the one brand colour
        "accent-soft": withVar("accent-soft"),
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { site: "76rem" },
    },
  },
  plugins: [],
};
