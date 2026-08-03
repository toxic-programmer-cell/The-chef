export const Radius = {
  xs: 4,
  sm: 8,
  md: 10,
  lg: 14,
  xl: 16,
  xxl: 18,
  card: 10,
  header: 22,
  tabBar: 24,
  full: 9999,
} as const;

export type RadiusToken = keyof typeof Radius;
