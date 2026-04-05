import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const shellStyle = style({
  display: "flex",
  flexDirection: "column",
  height: "100vh",
  width: "100vw",
  backgroundColor: vars.color.background,
  overflow: "hidden",
});

export const bodyStyle = style({
  display: "flex",
  flex: 1,
  overflow: "hidden",
});

// ── Left sidebar ──────────────────────────────────────────────────────────────

export const sidebarStyle = style({
  width: "280px",
  flexShrink: 0,
  display: "flex",
  flexDirection: "column",
  backgroundColor: vars.color.surfaceContainer,
  overflowY: "auto",
  padding: vars.spacing["5"],
  // Tonal step — no hard line
  boxShadow: `2px 0 0 ${vars.color.surfaceContainerHigh}`,
});

// ── Right panel ───────────────────────────────────────────────────────────────

export const rightPanelStyle = style({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  backgroundColor: vars.color.background,
  padding: vars.spacing["4"],
  gap: vars.spacing["3"],
});

// ── Tab bar ───────────────────────────────────────────────────────────────────

export const tabBarStyle = style({
  display: "flex",
  gap: vars.spacing["1"],
  flexShrink: 0,
});

export const tabStyle = style({
  padding: `${vars.spacing["2"]} ${vars.spacing["5"]}`,
  fontFamily: vars.font.label,
  fontSize: "0.8rem",
  fontWeight: 600,
  color: vars.color.onSurfaceVariant,
  backgroundColor: vars.color.surfaceContainerLow,
  border: "none",
  borderRadius: vars.radius.full,
  cursor: "pointer",
  transition: "color 0.15s, background-color 0.15s",
  ":hover": {
    color: vars.color.onSurface,
    backgroundColor: vars.color.surfaceContainerHigh,
  },
});

export const tabActiveStyle = style({
  color: vars.color.primary,
  backgroundColor: vars.color.primaryContainer,
  ":hover": {
    backgroundColor: vars.color.primaryContainer,
    color: vars.color.primary,
  },
});

export const tabDisabledStyle = style({
  opacity: 0.35,
  cursor: "not-allowed",
  pointerEvents: "none",
});

// ── Tab content card ──────────────────────────────────────────────────────────

export const tabContentStyle = style({
  flex: 1,
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  padding: vars.spacing["4"],
  backgroundColor: vars.color.surfaceContainerLow,
  borderRadius: vars.radius["3xl"],
  // Dark-mode depth shadow — black-based, not surface-color-based
  boxShadow: vars.shadow.ambient,
});
