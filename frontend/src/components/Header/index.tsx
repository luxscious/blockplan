import { headerStyle, logoStyle, taglineStyle } from "./header.css";

export function Header() {
  return (
    <header className={headerStyle}>
      <span className={logoStyle}>BlockPlan</span>
      <span className={taglineStyle}>Apartment → Voxels</span>
    </header>
  );
}
