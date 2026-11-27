/** @type {import('tailwindcss').Config} */
// توکن‌ها از CSS Variables (src/styles/global.css) خوانده می‌شوند؛ مرجع: DESIGN.md
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          elevated: 'var(--bg-elevated)',
        },
        nova: {
          cyan: 'var(--cyan)',
          purple: 'var(--purple)',
          blue: 'var(--blue)',
        },
        ink: {
          DEFAULT: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        success: 'var(--success)',
        warning: 'var(--warning)',
        error: 'var(--error)',
      },
      borderRadius: {
        control: 'var(--r-control)',
        card: 'var(--r-card)',
        panel: 'var(--r-panel)',
        login: 'var(--r-login)',
      },
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
