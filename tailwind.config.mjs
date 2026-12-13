/** @type {import('tailwindcss').Config} */
// "Contact Sheet" design system: a darkroom contact sheet. Paper background,
// ink type, one safelight-red accent, photos framed like 6x7 negatives.
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Source Serif 4 Variable"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Inter Variable"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        paper: { DEFAULT: '#F5F2EA', deep: '#ECE7DB' }, // page background, menus
        card: '#FBF9F4', // raised surfaces
        ink: { DEFAULT: '#1A1A1A', soft: '#33312D' }, // headings, body text
        mute: '#5E5A53', // secondary text (AA on paper)
        rule: '#D9D4C7', // borders and dividers
        safelight: { DEFAULT: '#B3261E', dark: '#8C1D17' }, // links, verdicts, accents
        moss: '#2F6B3A', // "yes" in comparison tables
        film: '#111111', // negative rebate around photos
      },
      maxWidth: { prose: '68ch' },
    },
  },
  plugins: [],
};
