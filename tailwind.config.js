/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FCFAF7',
        sand: '#F8EEED',
        sandDark: '#EAD9D7',
        terracotta: '#581622',
        terracottaDark: '#421019',
        terracottaLight: '#C59B6D',
        wineTint: '#F8EEED',
        gold: '#C59B6D',
        espresso: '#251216',
        taupe: '#644A4F',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(37, 18, 22, 0.08)',
        card: '0 20px 50px -15px rgba(88, 22, 34, 0.16)',
      },
    },
  },
  plugins: [],
};
