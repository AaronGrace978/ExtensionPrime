import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{ts,tsx}',
    './sidebar.html',
  ],
  theme: {
    extend: {
      colors: {
        // ExtensionPrime primary — sky/cyan accent
        ep: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        surface: {
          0: '#f8fafc',
          1: '#f1f5f9',
          2: '#e2e8f0',
          3: '#cbd5e1',
          4: '#94a3b8',
        },
        dark: {
          0: '#0f172a',
          1: '#1e293b',
          2: '#334155',
          3: '#475569',
          4: '#64748b',
        },
        // Sidebar — ExtensionPrime panel
        sidebar: {
          bg: '#0c1222',
          header: '#131c2e',
          border: '#1e3a5f',
          text: '#cbd5e1',
          muted: '#64748b',
        },
        accent: {
          blue: '#0ea5e9',
          cyan: '#06b6d4',
          purple: '#8b5cf6',
          green: '#10b981',
          red: '#ef4444',
          amber: '#f59e0b',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
