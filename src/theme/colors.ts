export const Colors = {
  // Brand & Primary Accents
  primary: '#EA580C',          // Vibrant Orange
  primaryLight: '#FFF7F2',     // Soft Peach surface tint
  primarySubtle: '#FFF3E0',    // Warm light orange badge/icon background
  primaryDark: '#C2410C',      // Deep orange hover/pressed state
  primaryBorder: '#FCEBE1',

  // Header & Navigation Dark Theme
  headerBackground: '#3B1A08', // Dark warm espresso brown header card
  headerText: '#FFFFFF',       // Primary header text
  headerSubtitle: '#E8D4C8',   // Secondary warm header text

  // Screen & Surface Backgrounds
  background: '#FAF7F4',       // Off-white warm background tint
  cardBackground: '#FFFFFF',   // Card surface background
  surface: '#FFFFFF',          // Card white surface background
  surfaceSubtle: '#FFF7F2',    // Subtle card background

  // Typography Colors
  textPrimary: '#361704',      // Deep warm espresso text
  textSecondary: '#8C776B',    // Warm muted brown text
  textMuted: '#A1A1AA',        // Neutral gray text
  placeholder: '#A1A1AA',      // Placeholder input text
  textInverse: '#FFFFFF',      // White text on dark surfaces
  textWhite: '#FFFFFF',
  successText: '#047857',
  dangerText: '#B91C1C',
  offlineText: '#D97706',

  // Borders & Dividers
  border: '#F0E5DC',           // Soft warm border tint
  borderLight: '#F1E8E2',      // Subtle card border
  borderInput: '#E4E4E7',      // Input field border
  borderSubtle: '#F8FAFC',     // Light divider line

  // Functional & Feedback Colors
  danger: '#EF4444',           // Red indicator / error badge
  success: '#10B981',          // Green status indicator
  successLight: '#F0FDF4',
  offline: '#F59E0B',
  offlineLight: '#FEF3C7',
  warning: '#F59E0B',          // Yellow alert
  info: '#3B82F6',             // Blue alert
  shadowColor: '#000000',

  // Neutral & Overlays
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0, 0, 0, 0.4)',
  transparent: 'transparent',
} as const;

export type ColorToken = keyof typeof Colors;

// Legacy Spacing export
export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

// Legacy Radii export
export const Radii = {
  xs: 4,
  sm: 8,
  md: 10,
  lg: 14,
  xl: 16,
  xxl: 18,
  card: 20,
  header: 22,
  tabBar: 24,
  full: 9999,
} as const;
