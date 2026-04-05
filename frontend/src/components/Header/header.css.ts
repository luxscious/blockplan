import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const headerStyle = style({
  height: "52px",
  backgroundColor: vars.color.surfaceContainer,
  display: "flex",
  alignItems: "center",
  padding: `0 ${vars.spacing["6"]}`,
  gap: vars.spacing["3"],
  flexShrink: 0,
  // Tonal separation — no border line per No-Line Rule
  boxShadow: `0 1px 0 ${vars.color.surfaceContainerHigh}`,
});

export const logoStyle = style({
  fontFamily: vars.font.headline,
  fontSize: "1.125rem",
  fontWeight: 700,
  color: vars.color.primary,
  letterSpacing: "-0.02em",
});

export const taglineStyle = style({
  fontFamily: vars.font.label,
  fontSize: "0.75rem",
  color: vars.color.onSurfaceVariant,
  fontWeight: 500,
  opacity: 0.7,
});
