/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ─── REPLACE THESE WITH YOUR ACTUAL BRAND COLORS FROM FIGMA ───
      colors: {
        brand: {
          primary:   '#FF3D00', // Your primary accent color
          secondary: '#1A1A1A', // Dark base
          white:     '#FFFFFF',
          light:     '#F5F5F5',
          muted:     '#888888',
        },
      },
      // ─── REPLACE WITH YOUR ACTUAL FONTS ───
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],  // Headings / hero text
        body:    ['"Outfit"', 'sans-serif'],       // Body / paragraphs
      },
      // Optional custom screen breakpoints
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
}
