import { createTheme, createThemeContract } from "@vanilla-extract/css";

export const vars = createThemeContract({
  color: {
    background: null,
    surface: null,
    surfaceContainerLowest: null,
    surfaceContainerLow: null,
    surfaceContainer: null,
    surfaceContainerHigh: null,
    surfaceContainerHighest: null,
    surfaceBright: null,
    surfaceDim: null,
    primary: null,
    primaryDim: null,
    primaryContainer: null,
    onPrimary: null,
    onPrimaryContainer: null,
    secondary: null,
    secondaryDim: null,
    secondaryContainer: null,
    onSecondary: null,
    onSecondaryContainer: null,
    tertiary: null,
    tertiaryContainer: null,
    onTertiary: null,
    onTertiaryContainer: null,
    onBackground: null,
    onSurface: null,
    onSurfaceVariant: null,
    outline: null,
    outlineVariant: null,
    error: null,
    errorContainer: null,
    onError: null,
    onErrorContainer: null,
    inverseSurface: null,
    inverseOnSurface: null,
    inversePrimary: null,
  },
  font: {
    headline: null,
    body: null,
    label: null,
  },
  radius: {
    sm: null,
    md: null,
    lg: null,
    xl: null,
    "2xl": null,
    "3xl": null,
    full: null,
  },
  shadow: {
    ambient: null,
  },
  spacing: {
    "1": null,
    "2": null,
    "3": null,
    "4": null,
    "5": null,
    "6": null,
    "8": null,
    "10": null,
    "12": null,
    "16": null,
    "20": null,
    "24": null,
  },
});

// Shared font + radius + spacing (same for both themes)
const sharedTokens = {
  font: {
    headline: "'Space Grotesk', sans-serif",
    body: "'Inter', sans-serif",
    label: "'Manrope', sans-serif",
  },
  radius: {
    sm: "0.25rem",
    md: "0.375rem",
    lg: "0.5rem",
    xl: "0.75rem",
    "2xl": "1rem",
    "3xl": "1.5rem",
    full: "9999px",
  },
  spacing: {
    "1": "0.25rem",
    "2": "0.5rem",
    "3": "0.75rem",
    "4": "1rem",
    "5": "1.25rem",
    "6": "1.5rem",
    "8": "2rem",
    "10": "2.5rem",
    "12": "3rem",
    "16": "4rem",
    "20": "5rem",
    "24": "6rem",
  },
};

export const lightTheme = createTheme(vars, {
  color: {
    background: "#f5f7f2",
    surface: "#f5f7f2",
    surfaceContainerLowest: "#ffffff",
    surfaceContainerLow: "#eff2ec",
    surfaceContainer: "#e6e9e4",
    surfaceContainerHigh: "#e0e4de",
    surfaceContainerHighest: "#daded8",
    surfaceBright: "#f5f7f2",
    surfaceDim: "#d1d6cf",
    primary: "#006b1b",
    primaryDim: "#005d16",
    primaryContainer: "#9bfc96",
    onPrimary: "#d1ffc8",
    onPrimaryContainer: "#006218",
    secondary: "#006096",
    secondaryDim: "#005483",
    secondaryContainer: "#add6ff",
    onSecondary: "#ebf3ff",
    onSecondaryContainer: "#004b76",
    tertiary: "#00656f",
    tertiaryContainer: "#10eafe",
    onTertiary: "#d4f9ff",
    onTertiaryContainer: "#005159",
    onBackground: "#2c2f2c",
    onSurface: "#2c2f2c",
    onSurfaceVariant: "#595c59",
    outline: "#757874",
    outlineVariant: "#abaea9",
    error: "#b02500",
    errorContainer: "#f95630",
    onError: "#ffefec",
    onErrorContainer: "#520c00",
    inverseSurface: "#0c0f0c",
    inverseOnSurface: "#9b9e99",
    inversePrimary: "#9bfc96",
  },
  shadow: {
    ambient: "0px 20px 40px rgba(44, 47, 44, 0.06)",
  },
  ...sharedTokens,
});

// ── Dark theme ────────────────────────────────────────────────────────────────
// Warm dark charcoals — no cold blue-grays. Primary inverts to light green.

export const darkTheme = createTheme(vars, {
  color: {
    // Surfaces — warm dark charcoal stack
    background: "#111412",
    surface: "#111412",
    surfaceContainerLowest: "#0c0e0d",
    surfaceContainerLow: "#171a18",
    surfaceContainer: "#1d201e",
    surfaceContainerHigh: "#252928",
    surfaceContainerHighest: "#303433",
    surfaceBright: "#2a2e2b",
    surfaceDim: "#111412",

    // Primary — light green for legibility on dark
    primary: "#8ded89",
    primaryDim: "#7cdc78",
    primaryContainer: "#004d11",
    onPrimary: "#00390a",
    onPrimaryContainer: "#9bfc96",

    // Secondary — sky blue
    secondary: "#8fc9ff",
    secondaryDim: "#6cb8f8",
    secondaryContainer: "#004b76",
    onSecondary: "#003549",
    onSecondaryContainer: "#c9e4ff",

    // Tertiary — cyan
    tertiary: "#83d3e0",
    tertiaryContainer: "#004e57",
    onTertiary: "#00363d",
    onTertiaryContainer: "#9ff0fe",

    // Text
    onBackground: "#dfe2dd",
    onSurface: "#dfe2dd",
    onSurfaceVariant: "#9ea49c",

    // Outline
    outline: "#686e67",
    outlineVariant: "#3b3f3b",

    // Error
    error: "#ffb4ab",
    errorContainer: "#5c1208",
    onError: "#690005",
    onErrorContainer: "#ffdad6",

    // Inverse
    inverseSurface: "#dfe2dd",
    inverseOnSurface: "#2d3130",
    inversePrimary: "#006b1b",
  },
  shadow: {
    ambient: "0px 20px 40px rgba(0, 0, 0, 0.45)",
  },
  ...sharedTokens,
});
