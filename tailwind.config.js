/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./www/index.html'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        surface: '#f8fafc',
        card: '#ffffff',
        ink: '#0f172a',
        muted: '#64748b',
        line: '#e2e8f0',
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Noto Sans Devanagari"',
          '"Kohinoor Devanagari"',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 2px 10px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.03)',
        card: '0 4px 16px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.03)',
        nav: '0 -4px 20px rgba(15, 23, 42, 0.06)',
        modal: '0 20px 50px rgba(15, 23, 42, 0.18)',
      },
    },
  },
  plugins: [],
};
