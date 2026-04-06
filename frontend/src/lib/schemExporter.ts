import { Buffer } from "buffer";
if (!globalThis.Buffer)
  globalThis.Buffer = Buffer as unknown as typeof globalThis.Buffer;

import { encode, Short, Int } from "@enginehub/nbt-ts";
import { gzipSync } from "fflate";
import type { VoxelGrid } from "@blockplan/shared/schema/voxelGrid";

// ── Varint encoding ──────────────────────────────────────────────────────────

function varintByteLength(value: number): number {
  let len = 0;
  do {
    len++;
    value >>>= 7;
  } while (value !== 0);
  return len;
}

function encodeVarint(buf: Uint8Array, offset: number, value: number): number {
  do {
    let byte = value & 0x7f;
    value >>>= 7;
    if (value !== 0) byte |= 0x80;
    buf[offset++] = byte;
  } while (value !== 0);
  return offset;
}

// ── Export palette ───────────────────────────────────────────────────────────

interface ExportPalette {
  entries: Record<string, number>;
  airIndex: number;
  size: number;
}

function buildExportPalette(grid: VoxelGrid): ExportPalette {
  const entries: Record<string, number> = {};

  entries["minecraft:air"] = 0;
  let nextIndex = 1;

  const sortedIds = Object.keys(grid.palette).sort();
  for (const blockId of sortedIds) {
    if (blockId === "minecraft:air") continue;
    entries[blockId] = nextIndex++;
  }

  return { entries, airIndex: 0, size: nextIndex };
}

// ── Build the index-remapping table (generator palette → export palette) ────

function buildRemapTable(
  genPalette: Record<string, number>,
  exportPalette: Record<string, number>,
): Int32Array {
  let maxGenIdx = 0;
  for (const idx of Object.values(genPalette)) {
    if (idx > maxGenIdx) maxGenIdx = idx;
  }

  const remap = new Int32Array(maxGenIdx + 1).fill(-1);
  for (const [blockId, genIdx] of Object.entries(genPalette)) {
    const exportIdx = exportPalette[blockId];
    if (exportIdx !== undefined) remap[genIdx] = exportIdx;
  }
  return remap;
}

// ── Dense volume → varint-encoded BlockData ──────────────────────────────────

function buildBlockData(grid: VoxelGrid, palette: ExportPalette): Buffer {
  const { width, height, depth, bounds, blocks } = grid;
  const totalCells = width * height * depth;

  const volume = new Int32Array(totalCells).fill(palette.airIndex);

  const remap = buildRemapTable(grid.palette, palette.entries);

  const minX = bounds.min.x;
  const minY = bounds.min.y;
  const minZ = bounds.min.z;
  const wTimesL = width * depth;

  for (const b of blocks) {
    const rx = b.x - minX;
    const ry = b.y - minY;
    const rz = b.z - minZ;
    const idx = rx + rz * width + ry * wTimesL;
    const mapped = remap[b.p];
    if (mapped >= 0) volume[idx] = mapped;
  }

  let byteLen = 0;
  for (let i = 0; i < totalCells; i++) {
    byteLen += varintByteLength(volume[i]);
  }

  const data = new Uint8Array(byteLen);
  let offset = 0;
  for (let i = 0; i < totalCells; i++) {
    offset = encodeVarint(data, offset, volume[i]);
  }

  return Buffer.from(data);
}

// ── Build the nbt-ts palette compound ────────────────────────────────────────

function buildPaletteTag(palette: ExportPalette): Record<string, Int> {
  const tag: Record<string, Int> = {};
  for (const [blockId, idx] of Object.entries(palette.entries)) {
    tag[blockId] = new Int(idx);
  }
  return tag;
}

// ── Public API ───────────────────────────────────────────────────────────────

export interface SchemExportOptions {
  name?: string;
  dataVersion?: number;
}

export function exportToSchem(
  grid: VoxelGrid,
  options: SchemExportOptions = {},
): Uint8Array {
  const { name = "BlockPlan Export", dataVersion = 3700 } = options;

  const palette = buildExportPalette(grid);
  const blockData = buildBlockData(grid, palette);
  const paletteTag = buildPaletteTag(palette);

  const nbtBuf = encode("", {
    Schematic: {
      Version: new Int(3),
      DataVersion: new Int(dataVersion),
      Width: new Short(grid.width),
      Height: new Short(grid.height),
      Length: new Short(grid.depth),
      Offset: new Int32Array([0, 0, 0]),
      Blocks: {
        Palette: paletteTag,
        Data: blockData,
        BlockEntities: [] as never[],
      },
      Metadata: {
        WEOffsetX: new Int(0),
        WEOffsetY: new Int(0),
        WEOffsetZ: new Int(0),
        Name: name,
      },
      Entities: [] as never[],
    },
  });

  return gzipSync(new Uint8Array(nbtBuf));
}

// ── Download helper (browser only) ───────────────────────────────────────────

export function downloadSchem(data: Uint8Array, filename: string): void {
  const copy = new Uint8Array(data) as BlobPart;
  const blob = new Blob([copy], { type: "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".schem") ? filename : `${filename}.schem`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
