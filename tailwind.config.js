/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}', './*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#c9a96e',
          light: '#e8d5b0',
          muted: '#c9a96e66',
          dark: '#a07840',
        },
        rose: {
          DEFAULT: '#d4899a',
          light: '#f2d5dc',
          muted: '#d4899a66',
          dark: '#a85f6e',
        },
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scroll-line': {
          '0%': { transform: 'scaleY(0)', opacity: '1' },
          '100%': { transform: 'scaleY(1)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'scroll-line': 'scroll-line 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
