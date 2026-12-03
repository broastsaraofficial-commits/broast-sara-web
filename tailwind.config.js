/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-yellow': '#FFD700',
        'brand-red': '#E31837',
      },
      // THIS IS THE MISSING PIECE: Connecting the fonts to Tailwind
      letterSpacing: { body: 'var(--body-tracking)' },
      fontFamily: {
        instrument: ['var(--font-instrument)', 'serif'],
        helvetica: ['Helvetica', 'Arial', 'sans-serif'],
        cairo: ['var(--font-cairo)', 'sans-serif'],
      },
      // English text is scaled up slightly on PC via --text-scale (set in app/globals.css)
      fontSize: {
        xs: ['calc(0.75rem * var(--text-scale, 1))', { lineHeight: 'calc(1rem * var(--text-scale, 1))' }],
        sm: ['calc(0.875rem * var(--text-scale, 1))', { lineHeight: 'calc(1.25rem * var(--text-scale, 1))' }],
        base: ['calc(1rem * var(--text-scale, 1))', { lineHeight: 'calc(1.5rem * var(--text-scale, 1))' }],
        lg: ['calc(1.125rem * var(--text-scale, 1))', { lineHeight: 'calc(1.75rem * var(--text-scale, 1))' }],
        xl: ['calc(1.25rem * var(--text-scale, 1))', { lineHeight: 'calc(1.75rem * var(--text-scale, 1))' }],
        '2xl': ['calc(1.5rem * var(--text-scale, 1))', { lineHeight: 'calc(2rem * var(--text-scale, 1))' }],
      },
    },
  },
  plugins: [],
}