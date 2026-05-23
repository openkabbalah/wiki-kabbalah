/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'kabbalah-dark': '#0f172a',
        'kabbalah-violet': '#752bdf',
        'kabbalah-gold': '#d4af37',
        'kabbalah-green': '#00d89e',
      },
    },
  },
  plugins: [],
}
