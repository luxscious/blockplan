import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const panelStyle = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.spacing["3"],
  height: "100%",
});

export const labelStyle = style({
  fontFamily: vars.font.label,
  fontSize: "0.6875rem",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: vars.color.onSurfaceVariant,
});

export const textareaStyle = style({
  flex: 1,
  fontFamily: "'JetBrains Mono', 'Fira Mono', 'Consolas', monospace",
  fontSize: "0.75rem",
  lineHeight: "1.7",
  backgroundColor: vars.color.surfaceContainerHigh,
  color: vars.color.onSurface,
  border: "none",
  borderRadius: vars.radius.xl,
  padding: vars.spacing["4"],
  resize: "none",
  outline: "none",
  transition: "background-color 0.15s, box-shadow 0.15s",
  ":focus": {
    backgroundColor: vars.color.surfaceContainer,
    boxShadow: `inset 3px 0 0 ${vars.color.primary}`,
  },
});
