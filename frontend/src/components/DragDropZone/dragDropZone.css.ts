import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const zoneStyle = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: vars.spacing["2"],
  padding: `${vars.spacing["6"]} ${vars.spacing["4"]}`,
  borderRadius: vars.radius["2xl"],
  // Ghost border — uses theme outlineVariant so it adapts to dark/light
  border: `1.5px dashed ${vars.color.outlineVariant}`,
  backgroundColor: vars.color.surfaceContainerHigh,
  cursor: "pointer",
  transition: "background-color 0.2s, border-color 0.2s",
  ":hover": {
    backgroundColor: vars.color.surfaceContainerHighest,
    borderColor: vars.color.primary,
  },
});

export const zoneDragOverStyle = style({
  backgroundColor: vars.color.primaryContainer,
  borderColor: vars.color.primary,
});

export const iconStyle = style({
  fontSize: "2rem",
  color: vars.color.onSurfaceVariant,
  lineHeight: 1,
  transition: "color 0.2s",
  selectors: {
    [`${zoneStyle}:hover &`]: {
      color: vars.color.primary,
    },
  },
});

export const titleStyle = style({
  fontFamily: vars.font.label,
  fontSize: "0.8rem",
  fontWeight: 700,
  color: vars.color.onSurface,
  textAlign: "center",
});

export const subtitleStyle = style({
  fontFamily: vars.font.body,
  fontSize: "0.7rem",
  color: vars.color.onSurfaceVariant,
  textAlign: "center",
  lineHeight: 1.4,
});

export const badgeStyle = style({
  fontFamily: vars.font.label,
  fontSize: "0.6rem",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: vars.color.onSurfaceVariant,
  backgroundColor: vars.color.surfaceContainerHighest,
  borderRadius: vars.radius.full,
  padding: `2px ${vars.spacing["2"]}`,
  opacity: 0.7,
});
