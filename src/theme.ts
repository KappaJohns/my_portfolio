import { createTheme } from '@mantine/core';

export const portfolioTheme = createTheme({
  fontFamily:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  headings: {
    fontFamily:
      "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    fontWeight: '700',
    sizes: {
      h1: { fontSize: 'clamp(2.5rem, 6vw, 5.25rem)', lineHeight: '1.08' },
      h2: { fontSize: 'clamp(2rem, 4vw, 3.1rem)', lineHeight: '1.14' },
      h3: { fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)', lineHeight: '1.25' },
    },
  },
  primaryColor: 'dark',
  defaultRadius: 'lg',
  black: '#1d1d1d',
  white: '#ffffff',
  colors: {
    lavender: [
      '#f7f7ff',
      '#f0f0ff',
      '#e3e3ff',
      '#d8d8ff',
      '#c2c2ff',
      '#a8a8ff',
      '#8f8fff',
      '#7373e6',
      '#5959cc',
      '#4040b3',
    ],
  },
  components: {
    Container: {
      defaultProps: {
        size: 'lg',
      },
    },
    Button: {
      defaultProps: {
        radius: 'md',
      },
    },
    Paper: {
      defaultProps: {
        radius: 'xl',
      },
    },
  },
});
