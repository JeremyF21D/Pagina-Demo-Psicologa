/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F4',
        sand: '#F2EBE3',
        sandDark: '#E6DDD2',
        terracotta: '#9E6B55',
        terracottaDark: '#825440',
        terracottaLight: '#C59B87',
        espresso: '#4A3B32',
        taupe: '#7A6A60',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(74, 59, 50, 0.08)',
        card: '0 20px 50px -15px rgba(158, 107, 85, 0.14)',
      },
    },
  },
  plugins: [],
};
