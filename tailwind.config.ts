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
        reva: {
          green: {
            DEFAULT: '#2E6F5E',     // Tone 1: Primary Fresh Sage Green
            light: '#4D947E',       // Tone 2: Light Mint-Sage Dual Accent
            soft: '#78B99E',        // Soft Botanical Green
            mint: '#D5ECDF',        // Pastel Mint Surface
            mist: '#EBF5EE',        // Ultra-light Mint Tint
            dark: '#215447',        // Balanced Deep Sage for contrast headers
            darker: '#183D33',      // Crisp Footer / Anchor Green
          },
          gold: {
            DEFAULT: '#E9D49B',
            light: '#F4E7C5',
            dark: '#C7AC6E',
            muted: '#BBA05E',
          },
          ivory: {
            DEFAULT: '#F5F0E4',
            light: '#FAF7F0',
            dark: '#EAE1CE',
          },
          charcoal: {
            DEFAULT: '#252525',
            dark: '#181818',
            light: '#363636',
          },
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        script: ['var(--font-script)', 'Playball', 'Great Vibes', 'cursive'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(46, 111, 94, 0.16)',
        'luxury-gold': '0 10px 30px -10px rgba(233, 212, 155, 0.35)',
        'luxury-dark': '0 25px 50px -12px rgba(24, 61, 51, 0.3)',
      },
    },
  },
  plugins: [],
};

export default config;
