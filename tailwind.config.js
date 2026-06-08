/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Pixel Mars Theme
        mars: {
          bg: '#0f172a',
          'bg-light': '#f0f4f8',
          card: '#0f172a',
          'card-light': '#ffffff',
          border: '#1e3a5f',
          'border-light': '#c8d4e0',
          text: '#e0e0e8',
          'text-light': '#1f1f2e',
          'text-muted': '#8888a0',
          'text-muted-light': '#666680',
          accent: '#2563EB',
          'accent-hover': '#3B82F6',
          'accent-dim': 'rgba(37,99,235,0.15)',
          gold: '#d4a853',
          'gold-dim': 'rgba(212,168,83,0.15)',
          danger: '#ff4466',
          warning: '#ffaa00',
          info: '#44aaff',
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        sans: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
        mono: ['"VT323"', 'monospace'],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
        pixel: '0px',
      },
      boxShadow: {
        pixel: '4px 4px 0px 0px rgba(0,0,0,0.3)',
        'pixel-accent': '4px 4px 0px 0px rgba(37,99,235,0.4)',
        'pixel-gold': '4px 4px 0px 0px rgba(212,168,83,0.4)',
        glow: '0 0 15px rgba(37,99,235,0.3)',
        'glow-gold': '0 0 15px rgba(212,168,83,0.3)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "pixel-blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "pixel-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        "pixel-slide-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pixel-fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "typing": {
          "0%": { width: "0" },
          "100%": { width: "100%" },
        },
        "star-twinkle": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.8)" },
        },
        "scroll-left": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pixel-blink": "pixel-blink 1s step-end infinite",
        "pixel-float": "pixel-float 2s ease-in-out infinite",
        "pixel-slide-up": "pixel-slide-up 0.5s ease-out",
        "pixel-fade-in": "pixel-fade-in 0.5s ease-out",
        "typing": "typing 2s steps(30, end)",
        "star-twinkle": "star-twinkle 1.5s ease-in-out infinite",
        "scroll-left": "scroll-left 30s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
