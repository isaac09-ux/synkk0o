/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    safelist: [
        // Ensure background fallbacks are never purged
        'bg-gradient-brand',
        'mix-blend-overlay',
        'opacity-15', 'opacity-25', 'opacity-30', 'opacity-35',
        // Arbitrary value classes used in JSX
        'bg-[var(--bg-accent)]'
    ],
    theme: {
        extend: {
            colors: {
                // Existing project colors (kept for compatibility)
                bg: '#ffffff',
                card: '#1e1f22',
                muted: '#ffffff',
                text: '#1e1f22',
                brand: '#3ad375',
                brand2: '#27b0ff',
                line: '#1b2230',

                // Semantic tokens mapped to CSS variables (new)
                surface: {
                    primary: 'var(--bg-primary)',
                    secondary: 'var(--bg-secondary)',
                    accent: 'var(--bg-accent)'
                },
                textToken: {
                    primary: 'var(--text-primary)',
                    secondary: 'var(--text-secondary)',
                    muted: 'var(--text-muted)'
                },
                brandToken: {
                    primary: 'var(--brand-primary)',
                    secondary: 'var(--brand-secondary)',
                    accent: 'var(--brand-accent)'
                },
                state: {
                    success: 'var(--success)',
                    warning: 'var(--warning)',
                    error: 'var(--error)',
                    info: 'var(--info)'
                },
                border: {
                    DEFAULT: 'var(--border)'
                },
                cardToken: {
                    DEFAULT: 'var(--card)'
                }
            },
            fontFamily: {
                sans: ['var(--font-inter)'],
            },
            backgroundImage: {
                'gradient-brand': 'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))',
            },

            // --- CÓDIGO AÑADIDO ---
            // Aquí es donde va el nuevo código
            keyframes: { // <-- NUEVO BLOQUE
                'gradient-subtle': {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
            },
            animation: { // <-- NUEVO BLOQUE
                // Aumenté la duración a 20s para que sea sutil, no distractora
                'gradient-subtle': 'gradient-subtle 20s ease-in-out infinite',
            },
            // --- FIN DEL CÓDIGO AÑADIDO ---

        },
    },
    plugins: [],
}