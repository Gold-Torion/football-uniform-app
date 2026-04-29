// Tailwind config aligned with NativeWind v4. Brand palette is sourced from
// the demo HTML (src/theme/colors.ts mirrors these values for any non-Tailwind
// callsite such as native status bar configuration).
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.tsx',
    './src/**/*.{ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Primary navy used in the demo header.
        primary: {
          DEFAULT: '#0D1B2A',
          900: '#06080F',
          800: '#0D1B2A',
          700: '#1A3A6E',
        },
        // Brand green for CTAs and success states.
        brand: {
          DEFAULT: '#22C55E',
          dark: '#16A34A',
          light: '#86EFAC',
        },
        danger: '#EF4444',
        warning: '#F59E0B',
        // Neutral surfaces matching the demo's slate palette.
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#F1F5F9',
          border: '#E2E8F0',
        },
        ink: {
          1: '#0F172A',
          2: '#475569',
          3: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['Inter_400Regular', 'System'],
        semibold: ['Inter_600SemiBold', 'System'],
        bold: ['Inter_700Bold', 'System'],
        black: ['Inter_900Black', 'System'],
      },
    },
  },
  plugins: [],
};
