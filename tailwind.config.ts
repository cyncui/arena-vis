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
        sand: '#e9dfc4',
        panel: '#090b10',
        warning: '#dfaba6',
        mint: '#c1d8cc',
        guide: '#080c0e',
        sage: '#b8d5c8',
        leaf: '#bed5c8',
        keycap: '#d1dbd7',
        thread: '#b9b2ca',
      },
      fontSize: { micro: '10px', caption: '11px', control: '13px' },
      width: { panel: '264px' },
      maxWidth: { label: '100px', node: '140px', detail: '200px' },
      borderRadius: { key: '3px' },
      boxShadow: {
        guide: '0 12px 40px rgba(0,0,0,0.35)',
        key: '0 2px 0 0 #141a1a',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        pixel: ['var(--font-pixel)'],
      },
    },
  },
  plugins: [],
};

export default config;
