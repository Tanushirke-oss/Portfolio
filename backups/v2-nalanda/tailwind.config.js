/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          DEFAULT: '#F3E6CE',
          light: '#F9F1E2',
          deep: '#E5D2B1',
          edge: '#CBB187',
        },
        kajal: {
          DEFAULT: '#24150E',
          soft: '#3D261A',
        },
        clay: {
          DEFAULT: '#5C3D2C',
          muted: '#7A5641',
        },
        sindoor: {
          DEFAULT: '#8F2D22',
          deep: '#6E2017',
          bright: '#A83226',
          soft: '#B94A3B',
        },
        indigo: {
          DEFAULT: '#152E3C',
          deep: '#0E202B',
          soft: '#1F4152',
          line: '#33586C',
        },
        haldi: {
          DEFAULT: '#C48F2E',
          bright: '#DCA948',
          soft: '#E4BD6F',
        },
        brass: {
          DEFAULT: '#9D6F22',
          muted: '#7D5718',
          line: '#C8AA7A',
        },
        ivory: {
          DEFAULT: '#F5EBD6',
          muted: '#D6C7AA',
          dim: '#AE9C7D',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
