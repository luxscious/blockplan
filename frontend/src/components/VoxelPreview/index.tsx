import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import type { VoxelGrid } from "@blockplan/shared/schema/voxelGrid";
import { VoxelRenderer } from "./VoxelRenderer";
import { canvasStyle } from "./voxelPreview.css";

interface VoxelPreviewProps {
  grid: VoxelGrid;
}

export function VoxelPreview({ grid }: VoxelPreviewProps) {
  const center = {
    x: (grid.bounds.min.x + grid.bounds.max.x) / 2,
    y: (grid.bounds.min.y + grid.bounds.max.y) / 2,
    z: (grid.bounds.min.z + grid.bounds.max.z) / 2,
  };

  const maxExtent = Math.max(grid.width, grid.depth, grid.height);
  const camDist = maxExtent * 1.5;

  // Isometric angle: 45° horizontal, ~35° vertical
  const camPos: [number, number, number] = [
    center.x + camDist,
    center.y + camDist * 0.75,
    center.z + camDist,
  ];

  return (
    <div className={canvasStyle}>
      <Canvas camera={{ position: camPos, fov: 60 }} shadows>
        <ambientLight intensity={0.6} />
        <directionalLight position={[20, 40, 20]} intensity={1.2} castShadow />

        <OrbitControls target={[center.x, center.y, center.z]} />

        <Grid
          position={[center.x, grid.bounds.min.y - 0.5, center.z]}
          args={[grid.width + 4, grid.depth + 4]}
          cellColor="#abaea9"
          sectionColor="#757874"
          cellSize={1}
          sectionSize={5}
          fadeDistance={80}
        />

        <VoxelRenderer grid={grid} />
      </Canvas>
    </div>
  );
}
