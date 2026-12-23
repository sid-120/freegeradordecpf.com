/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#1a56a8',
        'primary-dark': '#134080',
        success: '#27ae60',
        error: '#c0392b',
        warning: '#f39c12',
        canvas: '#f5f5f5',
        'canvas-elevated': '#ffffff',
        ink: '#333333',
        body: '#555555',
        mute: '#888888',
        faint: '#aaaaaa',
        hairline: '#e0e0e0',
        'hairline-soft': '#f0f0f0',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['Consolas', 'Monaco', 'Courier New', 'monospace'],
      },
      spacing: {
        xxs: '4px',
        xs: '8px',
        sm: '12px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        '2xl': '40px',
        '3xl': '64px',
        '4xl': '96px',
        section: '128px',
      },
      borderRadius: {
        sm: '6px',
        md: '12px',
        lg: '16px',
        pill: '100px',
        'pill-category': '64px',
        full: '9999px',
      },
    },
  },
  plugins: [],
}
