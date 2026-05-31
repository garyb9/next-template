export const theme = {
  colors: {
    // Backgrounds
    background: '#0a0a0a',
    backgroundSection: '#0f0f0f',
    backgroundCard: '#141414',

    // Text
    text: '#f0f0f0',
    textSecondary: '#a0a0a0',
    textMuted: '#6a6a6a',
    white: '#ffffff',

    // Links
    link: '#00e0c6',
    linkHover: '#00cfc0',

    // Accent (primary brand color — swap this to rebrand)
    accent: '#BC002D',
    accentHover: '#d4003a',
    accentGlow: 'rgba(188, 0, 45, 0.3)',

    // Code
    codeBackground: '#1a1a1a',

    // Structure
    border: '#2a2a2a',
    borderLight: '#3a3a3a',
    borderTransparent: 'rgba(160, 160, 160, 0.18)',

    // Shadows
    shadow: 'rgba(0, 0, 0, 0.4)',
    shadowLight: 'rgba(0, 0, 0, 0.04)',
    shadowMedium: 'rgba(0, 0, 0, 0.1)',
  },
  fonts: {
    body: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    heading: 'Space Grotesk, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"Fira Code", "Monaco", "Consolas", "Courier New", monospace',
    japanese:
      '"Noto Sans JP", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", Meiryo, sans-serif',
  },
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '4rem',
    hero: 'clamp(2.5rem, 6vw, 5rem)',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    base: '0.75rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
    section: 'clamp(4rem, 8vw, 8rem)',
  },
  maxWidth: {
    content: '1100px',
    narrow: '700px',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
  transitions: {
    fast: '0.15s ease',
    base: '0.25s ease',
    slow: '0.4s ease',
  },
  radius: {
    sm: '4px',
    base: '8px',
    lg: '16px',
    full: '9999px',
  },
} as const;

export type Theme = typeof theme;
