/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        kosha: {
          bone: '#F5F1EA',
          cream: '#EDE6D8',
          ink: '#1A1A1A',
          charcoal: '#2C2A27',
          clay: '#8B6F4E',
          sand: '#C9B99B',
          olive: '#5A5A3E',
          rust: '#8B4A2B',
          mist: '#D9D5CC',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        kosha: '1440px',
      },
      letterSpacing: {
        label: '0.2em',
      },
    },
  },
  plugins: [],
};
