export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'c-bg':      '#0D0F0E',
        'c-surface': '#111312',
        'c-card':    '#161A17',
        'c-border':  '#1E2420',
        'c-text':    '#E8F0EB',
        'c-muted':   '#5A6B5E',
        neon:        '#00FF88',
        'cyan-a':    '#00D4FF',
        'l-bg':      '#F8FAF9',
        'l-surface': '#FFFFFF',
        'l-card':    '#F0F4F2',
        'l-border':  '#D8E2DC',
        'l-text':    '#0D1F14',
        'l-muted':   '#607060',
        'green-pro': '#00A855',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
        body:    ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

