import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const panelStyle = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.spacing["6"],
  height: "100%",
});

export const sectionLabelStyle = style({
  fontFamily: vars.font.label,
  fontSize: "0.6875rem",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: vars.color.onSurfaceVariant,
  marginBottom: vars.spacing["3"],
});

export const rowStyle = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.spacing["1"],
  marginBottom: vars.spacing["3"],
});

export const sliderLabelStyle = style({
  display: "flex",
  justifyContent: "space-between",
  fontFamily: vars.font.body,
  fontSize: "0.8rem",
  color: vars.color.onSurface,
});

export const sliderValueStyle = style({
  fontFamily: vars.font.label,
  fontWeight: 600,
  color: vars.color.primary,
});

export const sliderStyle = style({
  width: "100%",
  accentColor: vars.color.primary,
  cursor: "pointer",
  marginTop: vars.spacing["1"],
});

export const swatchGridStyle = style({
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: vars.spacing["3"],
});

export const swatchContainerStyle = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: vars.spacing["1"],
});

export const swatchLabelStyle = style({
  fontFamily: vars.font.label,
  fontSize: "0.65rem",
  color: vars.color.onSurfaceVariant,
  textAlign: "center",
});

// ── Action buttons ────────────────────────────────────────────────────────────

export const buttonGroupStyle = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.spacing["2"],
  marginTop: "auto",
  paddingTop: vars.spacing["4"],
});

export const btnPrimaryStyle = style({
  width: "100%",
  padding: `${vars.spacing["3"]} ${vars.spacing["4"]}`,
  background: `linear-gradient(180deg, ${vars.color.primary} 0%, ${vars.color.primaryDim} 100%)`,
  color: vars.color.onPrimary,
  border: "none",
  borderRadius: vars.radius.full,
  fontFamily: vars.font.label,
  fontSize: "0.8125rem",
  fontWeight: 700,
  cursor: "pointer",
  letterSpacing: "0.02em",
  // Shadow uses the primary color — works on both light and dark
  boxShadow: `0 2px 12px ${vars.color.primaryContainer}`,
  transition: "box-shadow 0.15s, transform 0.1s",
  ":hover": {
    boxShadow: `0 4px 20px ${vars.color.primaryContainer}`,
    transform: "translateY(-1px)",
  },
  ":active": {
    transform: "translateY(0)",
    boxShadow: `0 1px 6px ${vars.color.primaryContainer}`,
  },
});

export const btnSecondaryStyle = style({
  width: "100%",
  padding: `${vars.spacing["2"]} ${vars.spacing["4"]}`,
  backgroundColor: vars.color.surfaceContainerHighest,
  color: vars.color.onSurface,
  border: "none",
  borderRadius: vars.radius.full,
  fontFamily: vars.font.label,
  fontSize: "0.8125rem",
  fontWeight: 600,
  cursor: "pointer",
  transition: "background-color 0.15s",
  ":hover": {
    backgroundColor: vars.color.surfaceContainerHigh,
  },
});

export const btnDisabledStyle = style({
  opacity: 0.4,
  cursor: "not-allowed",
  pointerEvents: "none",
});
