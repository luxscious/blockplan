import { useState, useEffect, useCallback } from "react";
import { Header } from "../Header";
import { JsonEditorPanel } from "../JsonEditorPanel";
import { BuildSettingsPanel } from "../BuildSettingsPanel";
import { VoxelPreview } from "../VoxelPreview";
import { exportToSchem, downloadSchem } from "../../lib/schemExporter";
import type { ApartmentModel } from "@blockplan/shared/schema/apartmentModel";
import type { VoxelGrid } from "@blockplan/shared/schema/voxelGrid";
import type { ZodError } from "zod";
import {
  shellStyle,
  bodyStyle,
  sidebarStyle,
  rightPanelStyle,
  tabBarStyle,
  tabStyle,
  tabActiveStyle,
  tabDisabledStyle,
  tabContentStyle,
} from "./appShell.css";

type RightTab = "json" | "model";

interface AppShellProps {
  rawJson: string;
  validationError: ZodError | null;
  parseError: string | null;
  parsedModel: ApartmentModel | null;
  voxelGrid: VoxelGrid | null;
  onJsonChange: (json: string) => void;
  onValidate: () => void;
  onLoadExample: () => void;
  onUpdatePalette: (patch: Partial<ApartmentModel["palette"]>) => void;
  onUpdateBuildSettings: (patch: Partial<ApartmentModel["buildSettings"]>) => void;
}

export function AppShell({
  rawJson,
  validationError,
  parseError,
  parsedModel,
  voxelGrid,
  onJsonChange,
  onValidate,
  onLoadExample,
  onUpdatePalette,
  onUpdateBuildSettings,
}: AppShellProps) {
  const [activeTab, setActiveTab] = useState<RightTab>("json");
  const [pendingSwitch, setPendingSwitch] = useState(false);

  const isValid = parsedModel !== null && validationError === null && parseError === null;
  const hasModel = voxelGrid !== null;

  // Switch to Model tab when validation succeeds.
  useEffect(() => {
    if (!pendingSwitch) return;
    if (voxelGrid) {
      setActiveTab("model");
      setPendingSwitch(false);
    } else if (validationError || parseError) {
      setPendingSwitch(false);
    }
  }, [pendingSwitch, voxelGrid, validationError, parseError]);

  const handleValidate = useCallback(() => {
    onValidate();
    setPendingSwitch(true);
  }, [onValidate]);

  const handleExportSchem = useCallback(() => {
    if (!voxelGrid) return;
    try {
      const name = parsedModel?.name ?? "blockplan-export";
      const data = exportToSchem(voxelGrid, { name });
      const filename = name.replace(/\s+/g, "_").toLowerCase();
      downloadSchem(data, filename);
    } catch (err) {
      console.error("Export failed:", err);
      alert(`Export failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }, [voxelGrid, parsedModel]);

  return (
    <div className={shellStyle}>
      <Header />

      <div className={bodyStyle}>
        {/* Left: settings + action buttons */}
        <aside className={sidebarStyle}>
          {parsedModel ? (
            <BuildSettingsPanel
              buildSettings={parsedModel.buildSettings}
              palette={parsedModel.palette}
              onUpdateBuildSettings={onUpdateBuildSettings}
              onUpdatePalette={onUpdatePalette}
              onValidate={handleValidate}
              onLoadExample={onLoadExample}
              onExportSchem={handleExportSchem}
              canExport={hasModel}
            />
          ) : (
            <BuildSettingsPanel
              buildSettings={{ scale: 1, wallThickness: 1, floorHeight: 1 }}
              palette={{ wall: "minecraft:stone_bricks", floor: "minecraft:oak_planks", window: "minecraft:glass", door: "minecraft:oak_door" }}
              onUpdateBuildSettings={onUpdateBuildSettings}
              onUpdatePalette={onUpdatePalette}
              onValidate={handleValidate}
              onLoadExample={onLoadExample}
              onExportSchem={handleExportSchem}
              canExport={hasModel}
            />
          )}
        </aside>

        {/* Right: JSON / Model tabs */}
        <div className={rightPanelStyle}>
          <nav className={tabBarStyle}>
            <button
              className={`${tabStyle} ${activeTab === "json" ? tabActiveStyle : ""}`}
              onClick={() => setActiveTab("json")}
            >
              JSON
            </button>
            <button
              className={`${tabStyle} ${activeTab === "model" ? tabActiveStyle : ""} ${!hasModel ? tabDisabledStyle : ""}`}
              onClick={() => hasModel && setActiveTab("model")}
            >
              Model
            </button>
          </nav>

          <div className={tabContentStyle}>
            {activeTab === "json" && (
              <JsonEditorPanel
                rawJson={rawJson}
                validationError={validationError}
                parseError={parseError}
                isValid={isValid}
                onJsonChange={onJsonChange}
              />
            )}
            {activeTab === "model" && voxelGrid && (
              <VoxelPreview grid={voxelGrid} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
