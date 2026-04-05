import { globalStyle } from "@vanilla-extract/css";
import { vars } from "./theme.css";

globalStyle("*, *::before, *::after", {
  boxSizing: "border-box",
  margin: 0,
  padding: 0,
});

globalStyle("html, body, #root", {
  height: "100%",
  width: "100%",
});

globalStyle("body", {
  fontFamily: vars.font.body,
  backgroundColor: vars.color.background,
  color: vars.color.onSurface,
  lineHeight: "1.5",
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
});

globalStyle("h1, h2, h3, h4, h5, h6", {
  fontFamily: vars.font.headline,
  color: vars.color.onSurface,
  lineHeight: "1.2",
});

globalStyle("input, textarea, select, button", {
  fontFamily: "inherit",
});

globalStyle(".material-symbols-outlined", {
  fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
  userSelect: "none",
});
