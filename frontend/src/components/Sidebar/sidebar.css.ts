import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const sidebarStyle = style({
  width: "320px",
  flexShrink: 0,
  backgroundColor: vars.color.surfaceContainer,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
});

export const sectionStyle = style({
  padding: vars.spacing["4"],
  borderBottom: `1px solid rgba(171,174,169,0.3)`,
  overflow: "auto",
  display: "flex",
  flexDirection: "column",
});

export const editorSectionStyle = style([sectionStyle, { flex: "1 1 auto", minHeight: 0 }]);
