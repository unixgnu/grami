/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'tg-dark': '#0F0F0F',
        'tg-card': '#1A1A1A',
        'tg-accent': '#0088CC',
        'tg-orange': '#FF6B00',
        'tg-muted': '#888888',
        'tg-border': '#2A2A2A',
        'tg-hover': '#252525',
        'tg-success': '#4CAF50',
        'tg-error': '#F44336',
      },
    },
  },
  plugins: [],
};
