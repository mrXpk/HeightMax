export const colors = {
  background: "#121212",
  card: "#1E1E1E",
  primary: "#4F46E5",
  secondary: "#06B6D4",
  success: "#22C55E",
  warning: "#F59E0B",
  error: "#EF4444",
  textPrimary: "#FFFFFF",
  textSecondary: "#B0B0B0",
  muted: "#6B7280",
  divider: "#2C2C2C",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radii = {
  input: 10,
  card: 16,
  button: 999,
};

export const typography = {
  h1: 28,
  h2: 22,
  body: 16,
  small: 13,
};

export const shadows = {
  card: {
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 6,
  },
};

export const theme = { colors, spacing, radii, typography, shadows };

export type Theme = typeof theme;


