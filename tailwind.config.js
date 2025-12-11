/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#FFFFFF',
        'light-gray': '#CFCFCF',
        'dark-gray': '#1a1a1a',
        'border-gray': '#333333',
      },
      backdropBlur: {
        'glass': '12px',
      },
      backgroundColor: {
        'glass': 'rgba(255, 255, 255, 0.05)',
        'glass-hover': 'rgba(255, 255, 255, 0.08)',
      },
      boxShadow: {
        'neon-glow': '0 0 20px rgba(255, 255, 255, 0.5), inset 0 0 20px rgba(255, 255, 255, 0.1)',
        'neon-glow-hover': '0 0 30px rgba(255, 255, 255, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.15)',
        'glass-border': '0 0 1px rgba(255, 255, 255, 0.3), inset 0 0 1px rgba(255, 255, 255, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(255, 255, 255, 0.5), inset 0 0 20px rgba(255, 255, 255, 0.1)',
          },
          '50%': {
            boxShadow: '0 0 30px rgba(255, 255, 255, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.15)',
          },
        },
      },
      spacing: {
        'gutter': '2rem',
      },
      fontSize: {
        'header': ['3.5rem', { lineHeight: '1.1' }],
        'subheader': ['1.875rem', { lineHeight: '1.2' }],
      },
      transitionDuration: {
        '300': '300ms',
        '500': '500ms',
      },
    },
  },
  plugins: [],
}
