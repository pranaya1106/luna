import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-n27)', 'sans-serif'],
        display: ['var(--font-druk)', 'Impact', 'Arial Black', 'sans-serif'],
      },
      colors: {
        'brand-red': '#E50914',
      },
      letterSpacing: {
        'tighter': '-0.02em',
        'super-tight': '-0.08em',
        'ultra-tight': '-0.15em',
      },
    },
  },
  plugins: [],
}
export default config
