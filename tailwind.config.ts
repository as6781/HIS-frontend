import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15251f',
        muted: '#64736d',
        canvas: '#f5f7f4',
        brand: { DEFAULT: '#176b52', dark: '#105440', soft: '#e6f2ec' },
        line: '#e5ebe6',
      },
      boxShadow: { card: '0 18px 50px rgba(21, 37, 31, 0.07)' },
      fontFamily: { sans: ['Arial', 'Helvetica', 'sans-serif'] },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};

export default config;
