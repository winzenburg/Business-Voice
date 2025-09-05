/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      fontFamily: {
        'primary': ['Montserrat', 'sans-serif'],
        'secondary': ['Lato', 'sans-serif'],
        'mono': ['Roboto Mono', 'monospace'],
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        // Title styles (Montserrat)
        '.text-title-xxl': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '48px',
          fontWeight: '600',
          lineHeight: '58px',
        },
        '.text-title-xl': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '40px',
          fontWeight: '600',
          lineHeight: '48px',
        },
        '.text-title-l': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '32px',
          fontWeight: '500',
          lineHeight: '42px',
        },
        '.text-title-m': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '24px',
          fontWeight: '500',
          lineHeight: '32px',
        },
        '.text-title-s': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '20px',
          fontWeight: '500',
          lineHeight: '28px',
        },
        '.text-title-xs': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '18px',
          fontWeight: '500',
          lineHeight: '26px',
        },
        // Body styles (Lato)
        '.text-body-xl': {
          fontFamily: 'Lato, sans-serif',
          fontSize: '18px',
          fontWeight: '400',
          lineHeight: '28px',
        },
        '.text-body-l': {
          fontFamily: 'Lato, sans-serif',
          fontSize: '16px',
          fontWeight: '400',
          lineHeight: '26px',
        },
        '.text-body-m': {
          fontFamily: 'Lato, sans-serif',
          fontSize: '14px',
          fontWeight: '400',
          lineHeight: '22px',
        },
        '.text-body-s': {
          fontFamily: 'Lato, sans-serif',
          fontSize: '12px',
          fontWeight: '400',
          lineHeight: '18px',
        },
        '.text-body-xs': {
          fontFamily: 'Lato, sans-serif',
          fontSize: '10px',
          fontWeight: '400',
          lineHeight: '16px',
        },
        // Label styles (Montserrat)
        '.text-label-l': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '16px',
          fontWeight: '500',
          lineHeight: '24px',
        },
        '.text-label-m': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '14px',
          fontWeight: '500',
          lineHeight: '20px',
        },
        '.text-label-s': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '12px',
          fontWeight: '500',
          lineHeight: '18px',
        },
        // Action styles (Montserrat)
        '.text-action-l': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '18px',
          fontWeight: '600',
          lineHeight: '18px',
        },
        '.text-action-m': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '16px',
          fontWeight: '600',
          lineHeight: '16px',
        },
        '.text-action-s': {
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '14px',
          fontWeight: '600',
          lineHeight: '14px',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}