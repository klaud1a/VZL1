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
          DEFAULT: '#f8fafc',
          muted: '#f1f5f9',
          tint: '#eef3f8',
        },
        navy: {
          DEFAULT: '#0b1526',
          soft: '#1e293b',
        },
        steel: {
          DEFAULT: '#2c4a6b',
          hover: '#1e3a5f',
          muted: '#5b7694',
          light: '#dce5ef',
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
