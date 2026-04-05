import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

// Valid — subtle tint using theme tokens, no hardcoded rgba
export const validStyle = style({
  fontFamily: vars.font.label,
  fontSize: "0.75rem",
  fontWeight: 600,
  color: vars.color.primary,
  padding: `${vars.spacing["2"]} ${vars.spacing["3"]}`,
  backgroundColor: vars.color.primaryContainer,
  borderRadius: vars.radius.lg,
  opacity: 0.9,
});

// Error — uses theme error tokens which are already dark-mode adjusted
export const errorContainerStyle = style({
  padding: `${vars.spacing["2"]} ${vars.spacing["3"]}`,
  backgroundColor: vars.color.errorContainer,
  borderRadius: vars.radius.lg,
});

export const errorTitleStyle = style({
  fontFamily: vars.font.label,
  fontSize: "0.75rem",
  fontWeight: 700,
  color: vars.color.error,
  marginBottom: vars.spacing["1"],
});

export const errorItemStyle = style({
  fontFamily: vars.font.body,
  fontSize: "0.7rem",
  color: vars.color.onSurfaceVariant,
  marginLeft: vars.spacing["3"],
  lineHeight: 1.5,
});
