/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0A08',
        stone: {
          950: '#0E0D0A',
          900: '#13110E',
          850: '#191612',
          800: '#211D17',
          700: '#322C23',
        },
        ivory: {
          DEFAULT: '#EAE3D2',
          muted: '#C9BFA9',
          dim: '#9B907C',
        },
        gold: {
          DEFAULT: '#C5A265',
          soft: '#D6BC8B',
          muted: '#9A7B4F',
          line: '#4A3F2E',
          hairline: 'rgba(197, 162, 101, 0.22)',
        },
        copper: {
          DEFAULT: '#8E5B3E',
          muted: '#6E4730',
        },
        bakery: {
          cream: '#F6EFE3',
          alabaster: '#FBF7F0',
          blush: '#DEC1B6',
          rose: '#A9786C',
          espresso: '#35221C',
          cocoa: '#6B4D42',
          champagne: '#B69469',
        },
      },
      fontFamily: {
        display: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
