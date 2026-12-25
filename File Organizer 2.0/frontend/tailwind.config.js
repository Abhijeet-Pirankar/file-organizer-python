/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#172554',
          100: '#1E3A8A',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#3B82F6',
        },
        surface: {
          DEFAULT: '#09090B',
          sidebar: '#0F0F12',
          card: '#111114',
          hover: '#18181B',
        },
        line: {
          DEFAULT: '#27272A',
          dashed: '#3F3F46',
        },
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out forwards',
      },
    },
  },
  plugins: [],
};
