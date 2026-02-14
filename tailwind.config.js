/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FBF8FF',
          100: '#F4EEFF',
          200: '#E6DBFF',
          300: '#CDB7FF',
          400: '#A47AFF',
          500: '#7A3BFF',
          600: '#5E29E6',
          700: '#471DAF',
          800: '#34147D',
          900: '#24104F',
          950: '#15062B',
        },
        secondary: {
          50: '#F6FEFB',
          100: '#E6FCF6',
          200: '#CFF8EE',
          300: '#9FF0DB',
          400: '#5EE0BF',
          500: '#21C49A',
          600: '#159972',
          700: '#0F6C53',
          800: '#0B4D3A',
          900: '#063224',
          950: '#031816',
        },
        accent: {
          50: '#FFF8F6',
          100: '#FFF0EC',
          200: '#FFDED6',
          300: '#FFBFA9',
          400: '#FF8F6B',
          500: '#FF5E2E',
          600: '#E64519',
          700: '#B83212',
          800: '#8A240D',
          900: '#5E1709',
          950: '#2D0804',
        },
        success: {
          50: '#F2FBF6',
          500: '#16A34A',
          700: '#0F7A36',
        },
        warning: {
          50: '#FFF8ED',
          500: '#F97316',
          700: '#C2410C',
        },
        error: {
          50: '#FFF2F2',
          500: '#EF4444',
          700: '#B91C1C',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};