import { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import type { VoxelGrid } from "@blockplan/shared/schema/voxelGrid";
import { getBlockColor } from "../../lib/blockColors";

interface VoxelRendererProps {
  grid: VoxelGrid;
}

// InstancedMesh renderer — one draw call per unique block type.
// Groups blocks by palette index, renders each group as an InstancedMesh.

export function VoxelRenderer({ grid }: VoxelRendererProps) {
  // Invert palette: index → blockId
  const indexToBlockId = useMemo(() => {
    const inv: Record<number, string> = {};
    for (const [blockId, idx] of Object.entries(grid.palette)) {
      inv[idx] = blockId;
    }
    return inv;
  }, [grid.palette]);

  // Group blocks by palette index
  const groups = useMemo(() => {
    const map = new Map<number, typeof grid.blocks>();
    for (const block of grid.blocks) {
      if (!map.has(block.p)) map.set(block.p, []);
      map.get(block.p)!.push(block);
    }
    return map;
  }, [grid.blocks]);

  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);

  return (
    <>
      {[...groups.entries()].map(([paletteIdx, blocks]) => {
        const blockId = indexToBlockId[paletteIdx] ?? "unknown";
        const color = getBlockColor(blockId);
        return (
          <InstancedGroup
            key={paletteIdx}
            blocks={blocks}
            color={color}
            geometry={geometry}
          />
        );
      })}
    </>
  );
}

interface InstancedGroupProps {
  blocks: VoxelGrid["blocks"];
  color: string;
  geometry: THREE.BoxGeometry;
}

const dummy = new THREE.Object3D();

function InstancedGroup({ blocks, color, geometry }: InstancedGroupProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    blocks.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [blocks]);

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, blocks.length]}>
      <meshLambertMaterial color={color} />
    </instancedMesh>
  );
}
