/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#DC2626',
          darkRed: '#991B1B',
          orange: '#F97316',
          cream: '#FFFDF9',
          charcoal: '#111827',
          gray: '#4B5563',
          light: '#F3F4F6',
        },
      },
    },
  },
  plugins: [],
};
