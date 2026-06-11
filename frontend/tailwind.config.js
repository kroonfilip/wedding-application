export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      fontFamily: {
        'tangerine': ['Tangerine', 'cursive'],
        'cormorant': ['Cormorant Garamond', 'serif'],
      },
      colors: {
        'wedding-bg-beige': '#e8ebd0',
      },
    },
  },
  plugins: [],
}
