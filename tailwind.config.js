/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', lg: '2rem' }, screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        royal: { DEFAULT: '#003B80', 50: '#EFF6FF', 100: '#DCEBFF', 200: '#B9D6FF', 600: '#004A9F', 700: '#003B80', 800: '#002E63', 900: '#00234D' },
        electric: { DEFAULT: '#007BFF', dark: '#0062CC' },
        cyan: { brand: '#00C6FF' },
        navy: '#00234D',
        ice: '#EFF6FF',
        body: '#334155',
        silver: { 100: '#F1F4F8', 200: '#E2E8F0', 300: '#CBD5E1', 400: '#A3B1C2' },
      },
      fontFamily: {
        heading: ['"Manrope Variable"', 'Manrope', '"Noto Sans Tamil Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', '"Noto Sans Tamil Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(0, 35, 77, 0.18)',
        card: '0 1px 2px rgba(0,35,77,.04), 0 12px 32px -14px rgba(0, 59, 128, 0.22)',
        glow: '0 12px 40px -10px rgba(0, 123, 255, 0.45)',
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #003B80 0%, #007BFF 60%, #00C6FF 100%)',
        'navy-gradient': 'linear-gradient(135deg, #00234D 0%, #003B80 100%)',
        'silver-sheen': 'linear-gradient(135deg, #FFFFFF 0%, #E2E8F0 45%, #FFFFFF 55%, #CBD5E1 100%)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        twinkle: { '0%,100%': { opacity: 0.3, transform: 'scale(.8)' }, '50%': { opacity: 1, transform: 'scale(1.1)' } },
        scrolldot: { '0%': { transform: 'translateY(0)', opacity: 1 }, '80%': { transform: 'translateY(14px)', opacity: 0 }, '100%': { opacity: 0 } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        scrolldot: 'scrolldot 1.8s ease-out infinite',
      },
    },
  },
  plugins: [],
};
