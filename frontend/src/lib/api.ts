import type { ApartmentModel } from "@blockplan/shared/schema/apartmentModel";
import type { VoxelGrid } from "@blockplan/shared/schema/voxelGrid";

// Named stubs for future backend integration.
// These are NOT called in the v1 preview flow.
// They will be swapped in when backend generation is needed for .schem export.

const API_BASE = "/api";

export async function generateVoxelsRemote(
  _model: ApartmentModel,
): Promise<VoxelGrid> {
  // TODO: swap in when backend is ready
  throw new Error("Backend voxel generation not yet implemented (501)");
}

export async function exportSchem(
  _grid: VoxelGrid,
  _filename?: string,
): Promise<Blob> {
  // TODO: swap in when .schem export is ready
  throw new Error("Schem export not yet implemented (501)");
}

export async function healthCheck(): Promise<{ status: string }> {
  const res = await fetch(`${API_BASE.replace("/api", "")}/health`);
  if (!res.ok) throw new Error(`Health check failed: ${res.status}`);
  return res.json() as Promise<{ status: string }>;
}
