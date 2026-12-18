/** @type {import('tailwindcss').Config} */
// Tailwind v4 reads tokens from CSS via `@theme inline` in src/index.css.
// This file is intentionally minimal — it only documents intent and provides
// a hook for future content plugins. Do NOT re-add color scales here;
// use the semantic tokens in index.css instead.
//
// Radius map (--radius-sm/md/lg) lives in @theme inline.
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
