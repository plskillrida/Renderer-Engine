// Default Design Tokens — sensible defaults inspired by Material 3
// Will be expanded in Phase 3

import type { DesignTokens } from "../types";

export const defaultTokens: DesignTokens = {
  colors: {
    primary: "#6200EE",
    onPrimary: "#FFFFFF",
    secondary: "#03DAC6",
    onSecondary: "#000000",
    surface: "#FFFFFF",
    onSurface: "#1C1B1F",
    error: "#B3261E",
    onError: "#FFFFFF",
    background: "#FFFBFE",
    outline: "#79747E",
  },
  typography: {
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      md: "1rem",
      lg: "1.25rem",
      xl: "1.5rem",
    },
    fontWeight: {
      light: 300,
      regular: 400,
      medium: 500,
      bold: 700,
    },
    lineHeight: {
      tight: "1.25",
      normal: "1.5",
      relaxed: "1.75",
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    full: 9999,
  },
  shadows: {
    sm: "0 1px 2px rgba(0,0,0,0.1)",
    md: "0 4px 6px rgba(0,0,0,0.1)",
    lg: "0 10px 15px rgba(0,0,0,0.1)",
  },
};
