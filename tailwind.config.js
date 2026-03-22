/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'monospace'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        exo: ['"Exo 2"', 'sans-serif'],
      },
      colors: {
        neon: {
          cyan: '#00f5ff',
          pink: '#ff006e',
          yellow: '#ffbe0b',
          green: '#06ffa5',
          purple: '#8338ec',
        },
        sky: {
          dark: '#020818',
          mid: '#041030',
          light: '#0a1f50',
        }
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-neon': 'pulseNeon 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'glitch': 'glitch 0.3s ease-in-out',
        'runner': 'runner 0.5s steps(4) infinite',
        'cloud-move': 'cloudMove 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        pulseNeon: {
          '0%, 100%': { textShadow: '0 0 10px #00f5ff, 0 0 20px #00f5ff' },
          '50%': { textShadow: '0 0 20px #00f5ff, 0 0 40px #00f5ff, 0 0 80px #00f5ff' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        cloudMove: {
          from: { transform: 'translateX(100vw)' },
          to: { transform: 'translateX(-200px)' },
        },
      },
    },
  },
  plugins: [],
}
