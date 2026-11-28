/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        gliker: ['Gliker', 'Montserrat', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#070d18',
          900: '#0b1626',
          850: '#101d31',
          800: '#14253d',
          700: '#1e3557',
          600: '#284672',
        },
        lime: {
          accent: '#22c55e',
          brand: '#34d399',
          light: '#bbf7d0',
          pill: '#a3e635',
        },
        brand: {
          brown: '#8b4513',
          'brown-dark': '#6d340e',
          'brown-light': '#a0522d',
          yellow: '#f59e0b',
          'yellow-light': '#fef3c7',
          mint: '#a7f3d0',
          cyan: '#38bdf8',
        }
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'soft-card': '0 8px 30px rgba(0, 0, 0, 0.05)',
        'lifted': '0 14px 40px rgba(0, 0, 0, 0.08)',
        'inner-glow': 'inset 0 2px 4px rgba(255, 255, 255, 0.25)',
      }
    },
  },
  plugins: [],
}
