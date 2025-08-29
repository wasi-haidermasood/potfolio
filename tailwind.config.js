/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#6366F1', dark: '#4F46E5' },
        accent: '#06B6D4'
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      backgroundImage: {
        'hero-grad': 'linear-gradient(90deg, rgba(99,102,241,0.08), rgba(79,70,229,0.04))'
      },
      borderRadius: { xl2: '1rem' }
    }
  },
  plugins: []
}
