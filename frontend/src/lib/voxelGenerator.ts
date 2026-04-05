import type { ApartmentModel, Wall, Opening } from "@blockplan/shared/schema/apartmentModel";
import type { VoxelGrid, PlacedBlock, VoxelBounds } from "@blockplan/shared/schema/voxelGrid";

// ── Palette registry (internal) ────────────────────────────────────────────────

interface PaletteRegistry {
  map: Record<string, number>; // blockId → index
  ids: string[];               // index → blockId
}

function buildPalette(blockIds: string[]): PaletteRegistry {
  // Deduplicate + sort alphabetically for determinism.
  // Same input always produces the same index assignment.
  const unique = [...new Set(blockIds)].sort();
  const map: Record<string, number> = {};
  unique.forEach((id, i) => {
    map[id] = i;
  });
  return { map, ids: unique };
}

// ── Bresenham 2D line rasterizer ──────────────────────────────────────────────

function bresenham2D(
  x0: number, z0: number,
  x1: number, z1: number,
): Array<[number, number]> {
  const points: Array<[number, number]> = [];
  let dx = Math.abs(x1 - x0);
  let dz = Math.abs(z1 - z0);
  let sx = x0 < x1 ? 1 : -1;
  let sz = z0 < z1 ? 1 : -1;
  let err = dx - dz;

  let cx = x0;
  let cz = z0;

  while (true) {
    points.push([cx, cz]);
    if (cx === x1 && cz === z1) break;
    const e2 = 2 * err;
    if (e2 > -dz) { err -= dz; cx += sx; }
    if (e2 < dx) { err += dx; cz += sz; }
  }

  return points;
}

// ── Normalize a 2D XZ vector ──────────────────────────────────────────────────

function normalize2D(dx: number, dz: number): { x: number; z: number } {
  const len = Math.sqrt(dx * dx + dz * dz);
  if (len === 0) return { x: 0, z: 0 };
  return { x: dx / len, z: dz / len };
}

// ── Build the opening holes Set for a single wall ─────────────────────────────

function buildHoles(
  line: Array<[number, number]>,
  openings: Opening[],
  wallThickness: number,
  _wallHeight: number, // in voxels — reserved for future use
  scale: number,
  dir: { x: number; z: number },
): Set<string> {
  const holes = new Set<string>();
  const perp = { x: -dir.z, z: dir.x }; // 90° CCW in XZ
  const halfThick = Math.floor(wallThickness / 2);

  for (const opening of openings) {
    const openingStartIdx = Math.floor(opening.offsetFromStart / scale);
    const openingEndIdx = Math.ceil((opening.offsetFromStart + opening.width) / scale); // exclusive

    // Y=0 is floor. Walls start at Y=1.
    const yBottom = Math.floor(opening.bottomOffset / scale) + 1;
    const yTop = Math.floor((opening.bottomOffset + opening.height) / scale);

    for (let i = openingStartIdx; i < openingEndIdx; i++) {
      if (i < 0 || i >= line.length) continue;
      const [cx, cz] = line[i];

      for (let t = -halfThick; t <= wallThickness - 1 - halfThick; t++) {
        const vx = Math.round(cx + t * perp.x);
        const vz = Math.round(cz + t * perp.z);

        for (let y = yBottom; y <= yTop; y++) {
          holes.add(`${vx},${y},${vz}`);
        }
      }
    }
  }

  return holes;
}

// ── Generate wall blocks ──────────────────────────────────────────────────────

function generateWallBlocks(
  wall: Wall,
  scale: number,
  wallThicknessVoxels: number,
  wallP: number,
  openingP: (type: "door" | "window") => number,
): PlacedBlock[] {
  const blocks: PlacedBlock[] = [];

  // Step 1 — Convert wall endpoints to voxel coordinates
  const vsX = Math.round(wall.start.x / scale);
  const vsZ = Math.round(wall.start.z / scale);
  const veX = Math.round(wall.end.x / scale);
  const veZ = Math.round(wall.end.z / scale);

  // Step 2 — Rasterize centerline
  const line = bresenham2D(vsX, vsZ, veX, veZ);
  if (line.length === 0) return blocks;

  // Wall height in voxels
  const wallHeightVoxels = Math.ceil(wall.height / scale);

  // Wall direction (unit vector in XZ)
  const dir = normalize2D(veX - vsX, veZ - vsZ);
  const perp = { x: -dir.z, z: dir.x };
  const halfThick = Math.floor(wallThicknessVoxels / 2);

  // Step 4 — Compute holes
  const holes = buildHoles(
    line,
    wall.openings,
    wallThicknessVoxels,
    wallHeightVoxels,
    scale,
    dir,
  );

  // Step 3 + 5 — Expand to wall thickness and emit blocks, skipping holes
  for (let i = 0; i < line.length; i++) {
    const [cx, cz] = line[i];

    for (let t = -halfThick; t <= wallThicknessVoxels - 1 - halfThick; t++) {
      const vx = Math.round(cx + t * perp.x);
      const vz = Math.round(cz + t * perp.z);

      for (let y = 1; y <= wallHeightVoxels; y++) {
        const key = `${vx},${y},${vz}`;
        if (!holes.has(key)) {
          blocks.push({ x: vx, y, z: vz, p: wallP });
        }
      }
    }
  }

  // Suppress openingP usage warning — reserved for future colored glass/door blocks
  void openingP;

  return blocks;
}

// ── Generate floor blocks ─────────────────────────────────────────────────────

function generateFloorBlocks(
  walls: Wall[],
  scale: number,
  floorP: number,
): PlacedBlock[] {
  // Find the bounding box of all wall endpoints to determine floor extent.
  let minX = Infinity, maxX = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;

  for (const wall of walls) {
    const sx = Math.round(wall.start.x / scale);
    const sz = Math.round(wall.start.z / scale);
    const ex = Math.round(wall.end.x / scale);
    const ez = Math.round(wall.end.z / scale);
    minX = Math.min(minX, sx, ex);
    maxX = Math.max(maxX, sx, ex);
    minZ = Math.min(minZ, sz, ez);
    maxZ = Math.max(maxZ, sz, ez);
  }

  if (!isFinite(minX)) return [];

  const blocks: PlacedBlock[] = [];
  for (let x = minX; x <= maxX; x++) {
    for (let z = minZ; z <= maxZ; z++) {
      blocks.push({ x, y: 0, z, p: floorP });
    }
  }
  return blocks;
}

// ── Main export ───────────────────────────────────────────────────────────────

export function generateVoxels(model: ApartmentModel): VoxelGrid {
  const { buildSettings: bs, palette: mat, walls } = model;
  const scale = bs.scale;
  const wallThicknessVoxels = bs.wallThickness;

  // Build palette registry from all material IDs in use.
  // Ceiling is deferred — not included in v1.
  // TODO: v2 — ceiling pass
  const blockIds = [mat.wall, mat.floor, mat.window, mat.door];
  const reg = buildPalette(blockIds);

  const allBlocks: PlacedBlock[] = [];

  // Floor
  allBlocks.push(...generateFloorBlocks(walls, scale, reg.map[mat.floor]));

  // Walls + openings
  for (const wall of walls) {
    allBlocks.push(
      ...generateWallBlocks(
        wall,
        scale,
        wallThicknessVoxels,
        reg.map[mat.wall],
        (type) => reg.map[type === "door" ? mat.door : mat.window],
      ),
    );
  }

  // Compute bounds
  if (allBlocks.length === 0) {
    const empty: VoxelGrid = {
      palette: reg.map,
      blocks: [],
      blockCount: 0,
      bounds: { min: { x: 0, y: 0, z: 0 }, max: { x: 0, y: 0, z: 0 } },
      width: 1,
      height: 1,
      depth: 1,
      generatedAt: new Date().toISOString(),
    };
    return empty;
  }

  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;

  for (const b of allBlocks) {
    if (b.x < minX) minX = b.x;
    if (b.x > maxX) maxX = b.x;
    if (b.y < minY) minY = b.y;
    if (b.y > maxY) maxY = b.y;
    if (b.z < minZ) minZ = b.z;
    if (b.z > maxZ) maxZ = b.z;
  }

  const bounds: VoxelBounds = {
    min: { x: minX, y: minY, z: minZ },
    max: { x: maxX, y: maxY, z: maxZ },
  };

  return {
    palette: reg.map,
    blocks: allBlocks,
    blockCount: allBlocks.length,
    bounds,
    width: maxX - minX + 1,
    height: maxY - minY + 1,
    depth: maxZ - minZ + 1,
    generatedAt: new Date().toISOString(),
  };
}
