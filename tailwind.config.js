/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--color-bg-primary-rgb) / <alpha-value>)',
        surface: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
        primaryBg: 'rgb(var(--color-bg-primary-rgb) / <alpha-value>)',
        secondaryBg: 'rgb(var(--color-bg-secondary-rgb) / <alpha-value>)',
        textPrimary: 'rgb(var(--color-text-primary-rgb) / <alpha-value>)',
        textSecondary: 'rgb(var(--color-text-secondary-rgb) / <alpha-value>)',
        textMuted: 'rgb(var(--color-text-muted-rgb) / <alpha-value>)',
        text: {
          DEFAULT: 'rgb(var(--color-text-primary-rgb) / <alpha-value>)',
          muted: 'rgb(var(--color-text-muted-rgb) / <alpha-value>)',
        },
        accent: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        'accent-hover': 'rgb(var(--color-primary-hover-rgb) / <alpha-value>)',
        primary: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        border: 'rgb(var(--color-line-rgb) / <alpha-value>)',
        brand: {
          50: '#FFFFFF',
          100: 'var(--color-bg-primary)' /* #F7F3EE */,
          200: 'var(--color-bg-secondary)' /* #ECE6DF */,
          300: 'var(--color-border)' /* #E8E2DB */,
          400: 'var(--color-accent)' /* #C77B54 */,
          500: 'var(--color-accent)' /* #C77B54 */,
          600: 'var(--color-accent-hover)' /* #A9603E */,
          700: 'var(--color-text-muted)' /* #9A9A9A */,
          800: 'var(--color-text-secondary)' /* #666666 */,
          900: 'var(--color-text-primary)' /* #111111 */,
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      spacing: {
        gutter: 'var(--space-gutter)',
        section: 'var(--space-section)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-md)',
        '2xl': 'var(--radius-lg)',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        glass: 'var(--shadow-glass)',
        glow: '0 0 0 1px var(--glass-border), var(--shadow-soft)',
      },
      backdropBlur: {
        glass: 'var(--blur-base)',
        strong: 'var(--blur-strong)',
      },
    },
  },
  plugins: [],
}
