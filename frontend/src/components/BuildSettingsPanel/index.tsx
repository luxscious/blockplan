import type { ApartmentModel } from "@blockplan/shared/schema/apartmentModel";
import { blockColors, FALLBACK_COLOR } from "../../lib/blockColors";
import { DragDropZone } from "../DragDropZone";
import {
  panelStyle,
  sectionLabelStyle,
  rowStyle,
  sliderLabelStyle,
  sliderValueStyle,
  sliderStyle,
  swatchGridStyle,
  swatchContainerStyle,
  swatchLabelStyle,
  buttonGroupStyle,
  btnPrimaryStyle,
  btnSecondaryStyle,
  btnDisabledStyle,
} from "./buildSettingsPanel.css";

interface BuildSettingsPanelProps {
  buildSettings: ApartmentModel["buildSettings"];
  palette: ApartmentModel["palette"];
  onUpdateBuildSettings: (patch: Partial<ApartmentModel["buildSettings"]>) => void;
  onUpdatePalette: (patch: Partial<ApartmentModel["palette"]>) => void;
  onValidate: () => void;
  onLoadExample: () => void;
  onExportSchem?: () => void;
  canExport?: boolean;
}

type PaletteKey = keyof ApartmentModel["palette"];

const PALETTE_KEYS: Array<{ key: PaletteKey; label: string }> = [
  { key: "wall", label: "Wall" },
  { key: "floor", label: "Floor" },
  { key: "window", label: "Window" },
  { key: "door", label: "Door" },
];

const BLOCK_OPTIONS = Object.keys(blockColors);

export function BuildSettingsPanel({
  buildSettings,
  palette,
  onUpdateBuildSettings,
  onUpdatePalette,
  onValidate,
  onLoadExample,
  onExportSchem,
  canExport = false,
}: BuildSettingsPanelProps) {
  return (
    <div className={panelStyle}>
      <DragDropZone />

      <div>
        <p className={sectionLabelStyle}>Build Settings</p>
        <div className={rowStyle}>
          <div className={sliderLabelStyle}>
            <span>Scale (m/voxel)</span>
            <span className={sliderValueStyle}>{buildSettings.scale.toFixed(1)}</span>
          </div>
          <input
            type="range"
            className={sliderStyle}
            min={0.5}
            max={3}
            step={0.5}
            value={buildSettings.scale}
            onChange={(e) =>
              onUpdateBuildSettings({ scale: parseFloat(e.target.value) })
            }
          />
        </div>
        <div className={rowStyle}>
          <div className={sliderLabelStyle}>
            <span>Wall thickness (voxels)</span>
            <span className={sliderValueStyle}>{buildSettings.wallThickness}</span>
          </div>
          <input
            type="range"
            className={sliderStyle}
            min={1}
            max={5}
            step={1}
            value={buildSettings.wallThickness}
            onChange={(e) =>
              onUpdateBuildSettings({
                wallThickness: parseInt(e.target.value, 10),
              })
            }
          />
        </div>
      </div>

      <div>
        <p className={sectionLabelStyle}>Block Palette</p>
        <div className={swatchGridStyle}>
          {PALETTE_KEYS.map(({ key, label }) => {
            const blockId = palette[key] ?? "";
            const color = blockColors[blockId] ?? FALLBACK_COLOR;
            return (
              <div key={key} className={swatchContainerStyle}>
                <select
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: color,
                    border: "none",
                    borderRadius: "0.5rem",
                    cursor: "pointer",
                    appearance: "none",
                    color: "transparent",
                    boxShadow: "0px 4px 12px rgba(44,47,44,0.12)",
                    transition: "transform 0.1s, box-shadow 0.1s",
                  }}
                  title={blockId}
                  value={blockId}
                  onChange={(e) => onUpdatePalette({ [key]: e.target.value })}
                >
                  {BLOCK_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt.replace("minecraft:", "")}
                    </option>
                  ))}
                </select>
                <span className={swatchLabelStyle}>{label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={buttonGroupStyle}>
        <button className={btnPrimaryStyle} onClick={onValidate}>
          Validate + Generate
        </button>
        <button className={btnSecondaryStyle} onClick={onLoadExample}>
          Load Example
        </button>
        <button
          className={`${btnSecondaryStyle} ${!canExport ? btnDisabledStyle : ""}`}
          onClick={onExportSchem}
          disabled={!canExport}
        >
          Export .schem
        </button>
      </div>
    </div>
  );
}
