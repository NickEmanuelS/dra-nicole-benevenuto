/** @type {import('tailwindcss').Config} */
// Mesma identidade do sistema da clínica (apps/web/src/theme.ts no repositório do sistema).
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: { DEFAULT: '#2C1D29', soft: '#4A3245', deep: '#1F141D' },
        gold: { DEFAULT: '#94692C', dark: '#6F4E1F', bright: '#D9B66E', pale: '#F3E6C8' },
        ink: { DEFAULT: '#2B2529', soft: '#6E6469' },
        pearl: '#F7F5F6',
        line: '#E8E2E5',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Times New Roman"', 'serif'],
        sans: ['"Manrope Variable"', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-foil': 'linear-gradient(135deg, #7A5420 0%, #C9A24E 45%, #E8CF8E 60%, #A97B36 100%)',
      },
    },
  },
  plugins: [],
};
