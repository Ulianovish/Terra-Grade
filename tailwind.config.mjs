/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9f1',
          100: '#dcf0de',
          200: '#bae0be',
          300: '#8fc896',
          400: '#5eab68',
          500: '#3a8a45', // Primary Green
          600: '#2a6f34',
          700: '#245a2c',
          800: '#1f4726',
          900: '#1b3c22',
          950: '#0c2111',
        },
        secondary: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d5dae2',
          300: '#b3bbc9',
          400: '#8a96ab',
          500: '#6d7991',
          600: '#5e6472', // Secondary Gray
          700: '#4d5260',
          800: '#424651',
          900: '#383c45',
          950: '#24262d',
        },
        accent: {
          50: '#fff8ed',
          100: '#ffefd4',
          200: '#ffdca8',
          300: '#ffc470',
          400: '#ffa337', // Accent Orange
          500: '#ff8800',
          600: '#e46a00',
          700: '#bd4c02',
          800: '#983c0a',
          900: '#7c330d',
          950: '#431805',
        },
        earth: {
          50: '#f7f6ef',
          100: '#eae7d5',
          200: '#d8d2b0',
          300: '#c4b985',
          400: '#b5a665', // Earth Tone
          500: '#a08c4e',
          600: '#8a7441',
          700: '#6f5c37',
          800: '#5c4c32',
          900: '#4e402d',
          950: '#2b2316',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'custom': '0 4px 20px -2px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'custom': '0.5rem',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};