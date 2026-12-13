/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        // Keep in step with the CSS variables in src/index.css.
        paper: '#f4f6f8',
        'paper-raised': '#ffffff',
        ink: '#0f1e33',
        slate: '#52607a',
        rule: '#d9dfe7',
        ledger: '#0e7c66',
        'ledger-soft': '#e2f0eb',
        amber: '#c98a1b',
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
      },
      maxWidth: {
        page: '78rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
