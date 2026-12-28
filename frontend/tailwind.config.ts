import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E12630',
          'red-dark': '#B91C24',
          'red-light': '#FEE2E4',
          black: '#0B0B0D',
          charcoal: '#18181B',
          slate: '#27272A',
          surface: '#F4F4F6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Barlow', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'red-glow': '0 10px 30px -10px rgba(225, 38, 48, 0.38)',
        'card-hover': '0 20px 40px -15px rgba(11, 11, 13, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
