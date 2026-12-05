/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'paper': '#F6F2E9',
        'paper-alt': '#EDE6D8',
        'paper-deep': '#E3DAC8',
        'ink': '#1A1714',
        'ink-soft': '#3F3932',
        'ink-muted': '#635B52',
        'rule': '#D6CCBC',
        'vermilion': '#9E1B1B',
        'vermilion-dark': '#7A1414',
        'ochre': '#8C6828',
        'lacquer': '#141210',
      },
      fontFamily: {
        'serif': ['"Cormorant Garamond"', 'Georgia', 'serif'],
        'sans': ['"DM Sans"', 'system-ui', 'sans-serif'],
        'mono': ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        'editorial': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
