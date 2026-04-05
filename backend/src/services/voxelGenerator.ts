// TODO: v2 — implement backend voxel generation here.
// This service is a placeholder. In v1, all voxel generation happens in the
// frontend (frontend/src/lib/voxelGenerator.ts).
//
// When ready, this should mirror the frontend generator and be used by the
// POST /api/voxels route for .schem export.

import type { ApartmentModel } from "@blockplan/shared/schema/apartmentModel";
import type { VoxelGrid } from "@blockplan/shared/schema/voxelGrid";

export function generateVoxels(_model: ApartmentModel): VoxelGrid {
  throw new Error("Backend voxelGenerator not implemented (v2 TODO)");
}
