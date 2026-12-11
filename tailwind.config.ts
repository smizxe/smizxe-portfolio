import type { Config } from 'tailwindcss'

export default {
    darkMode: ['selector', '[data-theme="dark"]'],
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Paper/ink tokens follow the theme (see src/index.css).
                paper: 'rgb(var(--paper) / <alpha-value>)',
                'paper-deep': 'rgb(var(--paper-deep) / <alpha-value>)',
                card: 'rgb(var(--card) / <alpha-value>)',
                ink: 'rgb(var(--ink) / <alpha-value>)',
                muted: 'rgb(var(--muted) / <alpha-value>)',
                line: 'rgb(var(--line) / <alpha-value>)',
                // The gouache flats stay the same day and night.
                tangerine: '#FF6A00',
                magenta: '#EE1F8A',
                grape: '#7B57F0',
                grass: '#3EA83E',
                cobalt: '#1C7FE2',
                flame: '#F4451E',
                zest: '#C9E250',
            },
            fontFamily: {
                display: ['var(--font-sans)', 'system-ui', 'sans-serif'],
                sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                none: '0',
                sm: '4px',
                DEFAULT: '8px',
                md: '12px',
                lg: '20px',
                xl: '28px',
                full: '9999px',
            },
            maxWidth: {
                shell: '1440px',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
            },
            animation: {
                marquee: 'marquee 60s linear infinite',
            },
        },
    },
    plugins: [],
} satisfies Config
