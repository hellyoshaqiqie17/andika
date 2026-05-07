import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Neo-brutalist pastel palette
        'soft-purple': '#B69CFF',
        'mint-green': '#A8F0D3',
        'lemon-yellow': '#F5F089',
        'pink-pastel': '#FFB3E6',
        'dark': '#111111',
        'off-white': '#FAFAF5',
      },
      fontFamily: {
        'space': ['Space Grotesk', 'sans-serif'],
        'display': ['Clash Display', 'sans-serif'],
        'general': ['General Sans', 'sans-serif'],
      },
      boxShadow: {
        'brutal': '6px 6px 0px 0px #111111',
        'brutal-sm': '4px 4px 0px 0px #111111',
        'brutal-lg': '8px 8px 0px 0px #111111',
        'brutal-hover': '8px 8px 0px 0px #111111',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'marquee': 'marquee 25s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
