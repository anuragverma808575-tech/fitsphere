/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#1DB954',
        'accent-light': '#1ed760',
        surface: '#121212',
        'surface-2': '#181818',
        'surface-3': '#282828',
        'surface-4': '#333333',
        muted: '#b3b3b3',
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'eq': 'equalize 0.8s ease-in-out infinite alternate',
      },
      keyframes: {
        equalize: {
          '0%': { height: '4px' },
          '100%': { height: '20px' },
        }
      }
    },
  },
  plugins: [],
}
