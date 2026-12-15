/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#05030f',
      },
      height: {
        screen: '100dvh', // dynamic viewport height — survives mobile URL bars
      },
    },
  },
  plugins: [],
}
