import { useReducer, useCallback } from "react";
import { ApartmentModelSchema } from "@blockplan/shared/schema/apartmentModel";
import type { ApartmentModel } from "@blockplan/shared/schema/apartmentModel";
import { generateVoxels } from "../lib/voxelGenerator";
import type { VoxelGrid } from "@blockplan/shared/schema/voxelGrid";
import { exampleModel } from "../data/exampleModel";
import type { ZodError } from "zod";

interface State {
  rawJson: string;
  parsedModel: ApartmentModel | null;
  voxelGrid: VoxelGrid | null;
  validationError: ZodError | null;
  parseError: string | null;
}

type Action =
  | { type: "SET_RAW_JSON"; payload: string }
  | { type: "VALIDATE_AND_GENERATE" }
  | { type: "LOAD_EXAMPLE" }
  | { type: "UPDATE_PALETTE"; payload: Partial<ApartmentModel["palette"]> }
  | { type: "UPDATE_BUILD_SETTINGS"; payload: Partial<ApartmentModel["buildSettings"]> };

function reduce(state: State, action: Action): State {
  switch (action.type) {
    case "SET_RAW_JSON":
      return { ...state, rawJson: action.payload };

    case "VALIDATE_AND_GENERATE": {
      let parsed: unknown;
      try {
        parsed = JSON.parse(state.rawJson);
      } catch {
        return {
          ...state,
          parsedModel: null,
          voxelGrid: null,
          validationError: null,
          parseError: "Invalid JSON — could not parse.",
        };
      }

      const result = ApartmentModelSchema.safeParse(parsed);
      if (!result.success) {
        return {
          ...state,
          parsedModel: null,
          voxelGrid: null,
          validationError: result.error,
          parseError: null,
        };
      }

      const grid = generateVoxels(result.data);
      return {
        ...state,
        parsedModel: result.data,
        voxelGrid: grid,
        validationError: null,
        parseError: null,
      };
    }

    case "LOAD_EXAMPLE": {
      const rawJson = JSON.stringify(exampleModel, null, 2);
      const grid = generateVoxels(exampleModel);
      return {
        rawJson,
        parsedModel: exampleModel,
        voxelGrid: grid,
        validationError: null,
        parseError: null,
      };
    }

    case "UPDATE_PALETTE": {
      if (!state.parsedModel) return state;
      const updated: ApartmentModel = {
        ...state.parsedModel,
        palette: { ...state.parsedModel.palette, ...action.payload },
      };
      const grid = generateVoxels(updated);
      return {
        ...state,
        rawJson: JSON.stringify(updated, null, 2),
        parsedModel: updated,
        voxelGrid: grid,
      };
    }

    case "UPDATE_BUILD_SETTINGS": {
      if (!state.parsedModel) return state;
      const updated: ApartmentModel = {
        ...state.parsedModel,
        buildSettings: { ...state.parsedModel.buildSettings, ...action.payload },
      };
      const grid = generateVoxels(updated);
      return {
        ...state,
        rawJson: JSON.stringify(updated, null, 2),
        parsedModel: updated,
        voxelGrid: grid,
      };
    }

    default:
      return state;
  }
}

const initial: State = {
  rawJson: JSON.stringify(exampleModel, null, 2),
  parsedModel: exampleModel,
  voxelGrid: generateVoxels(exampleModel),
  validationError: null,
  parseError: null,
};

export function useApartmentModel() {
  const [state, dispatch] = useReducer(reduce, initial);

  const setRawJson = useCallback((json: string) => {
    dispatch({ type: "SET_RAW_JSON", payload: json });
  }, []);

  const validateAndGenerate = useCallback(() => {
    dispatch({ type: "VALIDATE_AND_GENERATE" });
  }, []);

  const loadExample = useCallback(() => {
    dispatch({ type: "LOAD_EXAMPLE" });
  }, []);

  const updatePalette = useCallback((patch: Partial<ApartmentModel["palette"]>) => {
    dispatch({ type: "UPDATE_PALETTE", payload: patch });
  }, []);

  const updateBuildSettings = useCallback(
    (patch: Partial<ApartmentModel["buildSettings"]>) => {
      dispatch({ type: "UPDATE_BUILD_SETTINGS", payload: patch });
    },
    [],
  );

  return {
    ...state,
    setRawJson,
    validateAndGenerate,
    loadExample,
    updatePalette,
    updateBuildSettings,
  };
}
