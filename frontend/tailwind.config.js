/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:      '#FAF7F2',
        surface: '#FFFFFF',
        's2':    '#F4EFE7',
        ink: {
          DEFAULT: '#1F1B17',
          2:       '#5C5249',
          3:       '#8C7E6E',
        },
        line: {
          DEFAULT: '#E7DFD3',
          2:       '#EFE7DA',
        },
        accent: {
          DEFAULT: '#3C5A86',
          ink:     '#2E466B',
          soft:    '#ECF0F7',
          line:    '#CFD9E9',
        },
        success: { DEFAULT: '#2F6B4F', soft: '#E9F1EC' },
        warn:    { DEFAULT: '#B8842A', soft: '#F6EEDD' },
        danger:  { DEFAULT: '#B4452F', soft: '#F6E7E2' },
        star:    '#D9A52B',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        sm:      '6px',
        DEFAULT: '8px',
        lg:      '12px',
        xl:      '16px',
      },
      boxShadow: {
        sm:      '0 1px 2px rgba(31,27,23,.05)',
        DEFAULT: '0 1px 3px rgba(31,27,23,.06), 0 6px 16px rgba(31,27,23,.05)',
        lg:      '0 12px 40px rgba(31,27,23,.10)',
      },
    },
  },
  plugins: [],
};
