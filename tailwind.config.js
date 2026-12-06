/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#ffffff',
        surface: {
          DEFAULT: '#f6f8fb',
          muted: '#edf2f7',
          tint: '#e7eef6',
        },
        navy: {
          DEFAULT: '#091426',
          soft: '#1b2b44',
        },
        steel: {
          DEFAULT: '#23466e',
          hover: '#183454',
          muted: '#526f91',
          light: '#d8e3ef',
        },
        datum: {
          DEFAULT: '#c8372d',
        },
        rule: {
          DEFAULT: '#cbd5e1',
          strong: '#94a3b8',
          subtle: '#e2e8f0',
        },
      },
      fontFamily: {
        sans: ['Barlow', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
