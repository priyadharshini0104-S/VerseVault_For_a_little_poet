/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#0f1020',
        plum: '#6f4c9b',
        rose: '#f7d6e0',
        cream: '#fff7f2',
        gold: '#ffd166'
      },
      boxShadow: {
        glow: '0 20px 45px rgba(111, 76, 155, 0.22)'
      },
      backgroundImage: {
        'verse-gradient':
          'radial-gradient(circle at top, rgba(247,214,224,0.7), transparent 40%), linear-gradient(135deg, #fff7f2 0%, #f6eefc 40%, #eef6ff 100%)'
      }
    }
  },
  plugins: []
};