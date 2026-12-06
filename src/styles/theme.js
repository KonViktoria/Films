export const theme = Object.freeze({
  space: [0, 4, 8, 16, 32, 64, 72, 128, 256, 400, 512, 740],

  fonts: {
    body: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    heading: 'Georgia, "Times New Roman", serif',
    monospace: 'Menlo, monospace',
  },

  fontSizes: {
    xs: 12,
    s: 14,
    m: 16,
    ml: 24,
    l: 32,
    xl: 48,
    xxl: 64,
  },

  fontWeights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  lineHeights: {
    body: 1.5,
    heading: 1.125,
  },

  colors: {
    primary: '#F5E6CD',
    secondary: '#A69B8D',
    activeText: '#121110',
    background: '#121110',
    headerBcg: '#171310',
    footerBcg: '#171310',
    cardBcg: '#211B16',
    buttonBcg: '#211B16',
    navBcg: '#211B16',
    hoverBcg: '#362A20',
    description: '#D4C6B5',
    logoColor: '#F5B544',
    gold: '#F5B544',
    goldLight: '#FFDA91',
    goldDark: '#C88A32',
    border: '#8C6A3D',
    borderMuted: '#3D3329',
    rating: '#FFB52E',
    favorite: '#F5B544',
    error: '#E57373',

    transparent: 'transparent',
  },

  gradients: {
    gold: 'linear-gradient(135deg, #FFDA91, #F5B544)',

    background: 'linear-gradient(180deg, #211B16, #121110)',

    card: 'linear-gradient(to top, #121110 0%, transparent 100%)',
    hero: 'linear-gradient(to right, #121110 0%, transparent 100%)',
  },

  radii: {
    none: '0',
    normal: '2px',
    small: '6px',
    medium: '10px',
    large: '18px',
    pill: '50px',
    round: '50%',
    sadVew: '18px',
    ratingVew: '5px',
  },

  borders: {
    none: 'none',
    normal: '1px solid #3D3329',
    gold: '1px solid #8C6A3D',
    active: '1px solid #F5B544',
  },

  shadows: {
    textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',

    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',

    goldGlow: '0 0 15px rgba(245, 181, 68, 0.35)',

    goldHover: '0 0 12px rgba(245, 181, 68, 0.2)',
  },

  transitions: {
    fast: '150ms ease',
    normal: '300ms ease',
    slow: '500ms ease',
  },
});