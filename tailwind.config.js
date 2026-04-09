/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'surface': '#0a0a0f',
        'surface-elevated': '#12121a',
        'surface-card': '#1a1a27',
        'surface-hover': '#222233',
        'border-subtle': '#2a2a3d',
        'border-bright': '#3a3a55',
        'text-primary': '#f0f0f5',
        'text-secondary': '#a0a0b8',
        'text-muted': '#6b6b85',
        'openai-green': '#10a37f',
        'openai-green-light': '#1abe94',
        'anthropic-orange': '#d4855a',
        'anthropic-purple': '#8b5cf6',
        'method-get': '#22c55e',
        'method-post': '#3b82f6',
        'method-put': '#eab308',
        'method-delete': '#ef4444',
        'accent-blue': '#3b82f6',
        'accent-cyan': '#06b6d4',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(59, 130, 246, 0.15), transparent)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}