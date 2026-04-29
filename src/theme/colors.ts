/**
 * Brand palette mirrored from tailwind.config.js. Use Tailwind classes whenever
 * possible; this file exists for the few APIs that need raw hex strings
 * (StatusBar, native splash, libraries that don't accept className).
 */
export const colors = {
  primary: '#0D1B2A',
  primary900: '#06080F',
  primary700: '#1A3A6E',
  brand: '#22C55E',
  brandDark: '#16A34A',
  danger: '#EF4444',
  warning: '#F59E0B',
  surface: '#FFFFFF',
  surfaceSubtle: '#F1F5F9',
  surfaceBorder: '#E2E8F0',
  ink1: '#0F172A',
  ink2: '#475569',
  ink3: '#94A3B8',
} as const;
