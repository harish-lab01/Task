import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#6C3AE8',
        'brand-secondary': '#E83A8C',
        'brand-accent': '#3AACE8',
        'dark-bg': '#0A0A0F',
        'dark-card': '#12121A',
        'dark-border': '#1E1E2E',
        'light-bg': '#F8F7FF',
        'light-card': '#FFFFFF',
      },
      fontFamily: {
        heading: ['var(--font-plus-jakarta)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      keyframes: {
        fadeSlideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(-10px)' },
          '50%': { transform: 'translateY(10px)' },
        },
        blobMove: {
          '0%': { transform: 'scale(1) translate(0px, 0px)' },
          '33%': { transform: 'scale(1.1) translate(20px, -20px)' },
          '66%': { transform: 'scale(0.95) translate(-15px, 15px)' },
          '100%': { transform: 'scale(1) translate(0px, 0px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        wipeUp: {
          '0%': { clipPath: 'inset(0 0 0 0)' },
          '100%': { clipPath: 'inset(0 0 100% 0)' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '0.6' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
        progressBar: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        staggerIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glint: {
          '0%': { left: '-100%' },
          '100%': { left: '200%' },
        },
      },
      animation: {
        fadeSlideUp: 'fadeSlideUp 0.8s ease-out forwards',
        fadeIn: 'fadeIn 0.6s ease-out forwards',
        float: 'float 3s ease-in-out infinite',
        blobMove: 'blobMove 8s ease-in-out infinite alternate',
        shimmer: 'shimmer 2s linear infinite',
        gradientShift: 'gradientShift 4s ease infinite',
        bounce: 'bounce 1.5s ease-in-out infinite',
        slideUp: 'slideUp 0.5s ease-out forwards',
        wipeUp: 'wipeUp 0.8s ease-in-out forwards',
        countUp: 'countUp 0.6s ease-out forwards',
        ripple: 'ripple 0.6s linear forwards',
        staggerIn: 'staggerIn 0.5s ease-out forwards',
        glint: 'glint 1.5s ease-in-out',
      },
      boxShadow: {
        'brand': '0 0 30px rgba(108, 58, 232, 0.3)',
        'brand-lg': '0 0 60px rgba(108, 58, 232, 0.4)',
        'pink': '0 0 30px rgba(232, 58, 140, 0.3)',
        'glow': '0 0 40px rgba(108, 58, 232, 0.2), 0 0 80px rgba(232, 58, 140, 0.1)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #6C3AE8, #E83A8C)',
        'gradient-brand-wide': 'linear-gradient(135deg, #6C3AE8, #E83A8C, #3AACE8)',
      },
    },
  },
  plugins: [],
};

export default config;
