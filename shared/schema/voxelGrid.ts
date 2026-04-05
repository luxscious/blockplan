// VoxelGrid — the output of the voxel generator.
// Consumed by VoxelPreview for rendering and (future) .schem export.

export interface PlacedBlock {
  x: number;
  y: number;
  z: number;
  p: number; // palette index
}

export interface VoxelBounds {
  min: { x: number; y: number; z: number };
  max: { x: number; y: number; z: number };
}

export interface VoxelGrid {
  // palette maps blockId → palette index
  // e.g. { "minecraft:stone_bricks": 0, "minecraft:oak_planks": 1 }
  palette: Record<string, number>;

  blocks: PlacedBlock[];
  blockCount: number;

  bounds: VoxelBounds;

  // Convenience dimensions (derived from bounds)
  width: number;  // max.x - min.x + 1
  height: number; // max.y - min.y + 1
  depth: number;  // max.z - min.z + 1

  generatedAt: string; // ISO timestamp
}
