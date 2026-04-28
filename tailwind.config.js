module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          950: '#030304',
          900: '#0A0A0F',
          800: '#12121A',
          700: '#1A1A26',
          600: '#222233',
          500: '#2E2E44',
          400: '#3D3D5C',
        },
        crimson: {
          500: '#DC143C',
          600: '#B01030',
          700: '#8B0020',
        },
        gold: {
          400: '#FFD700',
          500: '#FFC200',
        },
        team: {
          town:    '#4CAF50',
          mafia:   '#F44336',
          neutral: '#607D8B',
        },
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'noir':      '0 4px 32px rgba(0,0,0,0.8)',
        'glow-red':  '0 0 20px rgba(220,20,60,0.4)',
        'glow-blue': '0 0 20px rgba(33,150,243,0.4)',
        'glow-gold': '0 0 20px rgba(255,215,0,0.3)',
      },
      animation: {
        'flicker':    'flicker 3s infinite',
        'float':      'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s infinite',
      },
    },
  },
  plugins: [],
};
