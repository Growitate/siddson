/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          900: 'rgb(var(--navy-900-rgb) / <alpha-value>)',
          800: 'rgb(var(--navy-800-rgb) / <alpha-value>)',
        },
        teal: {
          600: 'rgb(var(--teal-600-rgb) / <alpha-value>)',
          700: 'rgb(var(--teal-700-rgb) / <alpha-value>)',
        },
        warm: 'rgb(var(--bg-warm-rgb) / <alpha-value>)',
        surfaceBorder: 'rgb(var(--border-rgb) / <alpha-value>)',
        bodyText: 'rgb(var(--text-body-rgb) / <alpha-value>)',
        blockMint: 'rgb(var(--block-mint-rgb) / <alpha-value>)',
        blockBlue: 'rgb(var(--block-blue-rgb) / <alpha-value>)',
        blockLilac: 'rgb(var(--block-lilac-rgb) / <alpha-value>)',
        chipYellow: 'rgb(var(--chip-yellow-rgb) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        site: '1200px',
      },
      borderRadius: {
        card: '16px',
        'card-lg': '20px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(15, 42, 61, 0.06)',
        'card-hover': '0 4px 14px rgba(15, 42, 61, 0.08)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};
