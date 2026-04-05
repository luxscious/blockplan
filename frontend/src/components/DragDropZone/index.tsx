import { useState } from "react";
import {
  zoneStyle,
  zoneDragOverStyle,
  iconStyle,
  titleStyle,
  subtitleStyle,
  badgeStyle,
} from "./dragDropZone.css";

export function DragDropZone() {
  const [isDragOver, setIsDragOver] = useState(false);

  return (
    <div
      className={`${zoneStyle} ${isDragOver ? zoneDragOverStyle : ""}`}
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={(e) => { e.preventDefault(); setIsDragOver(false); /* no-op */ }}
      onClick={() => { /* no-op */ }}
      role="button"
      tabIndex={0}
      aria-label="Drop floor plan file"
    >
      <span className={`material-symbols-outlined ${iconStyle}`}>
        upload_file
      </span>
      <p className={titleStyle}>Drop floor plan</p>
      <p className={subtitleStyle}>
        .json or .ifc file
      </p>
      <span className={badgeStyle}>coming soon</span>
    </div>
  );
}
