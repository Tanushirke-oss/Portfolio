/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#211B16',
          deep: '#191410',
          soft: '#27201A',
        },
        walnut: {
          DEFAULT: '#30251C',
          light: '#3A2D22',
          deep: '#241C15',
        },
        bronze: {
          DEFAULT: '#A47B4B',
          bright: '#BE9662',
          muted: '#7E5E38',
          line: '#4D3C2B',
        },
        sandstone: {
          DEFAULT: '#B99A72',
          muted: '#9C8260',
        },
        parchment: {
          DEFAULT: '#D6C4A1',
          soft: '#DFD0B3',
          deep: '#C3AF88',
        },
        ivory: {
          DEFAULT: '#E8DDC6',
          muted: '#C8B99D',
          dim: '#A19178',
        },
        terracotta: {
          DEFAULT: '#6B392D',
          soft: '#87493A',
          deep: '#512920',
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
