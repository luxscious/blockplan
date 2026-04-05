import { AppShell } from "./components/AppShell";
import { useApartmentModel } from "./hooks/useApartmentModel";

export function App() {
  const {
    rawJson,
    parsedModel,
    voxelGrid,
    validationError,
    parseError,
    setRawJson,
    validateAndGenerate,
    loadExample,
    updatePalette,
    updateBuildSettings,
  } = useApartmentModel();

  return (
    <AppShell
      rawJson={rawJson}
      validationError={validationError}
      parseError={parseError}
      parsedModel={parsedModel}
      voxelGrid={voxelGrid}
      onJsonChange={setRawJson}
      onValidate={validateAndGenerate}
      onLoadExample={loadExample}
      onUpdatePalette={updatePalette}
      onUpdateBuildSettings={updateBuildSettings}
    />
  );
}
