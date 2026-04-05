// Maps Minecraft block IDs to hex colors for 3D preview rendering.
// This is intentionally a simple static map — no dynamic lookup.

export const blockColors: Record<string, string> = {
  "minecraft:stone_bricks": "#8c8c8c",
  "minecraft:cobblestone": "#7a7a7a",
  "minecraft:stone": "#909090",
  "minecraft:bricks": "#a05040",
  "minecraft:oak_planks": "#c8a96e",
  "minecraft:spruce_planks": "#7a5c30",
  "minecraft:birch_planks": "#d4c48a",
  "minecraft:glass": "#a8d8ea",
  "minecraft:glass_pane": "#a8d8ea",
  "minecraft:oak_door": "#b08040",
  "minecraft:iron_door": "#c0c0c0",
  "minecraft:oak_log": "#7a5c30",
  "minecraft:spruce_log": "#5a3c1a",
  "minecraft:oak_slab": "#c8a96e",
  "minecraft:oak_stairs": "#c8a96e",
  "minecraft:white_wool": "#f0f0f0",
  "minecraft:light_gray_wool": "#b0b0b0",
  "minecraft:gray_wool": "#707070",
  "minecraft:obsidian": "#1a1020",
  "minecraft:quartz_block": "#e8e4d8",
  "minecraft:white_concrete": "#e8e8e8",
  "minecraft:light_gray_concrete": "#b0aba4",
  "minecraft:gray_concrete": "#4a4a4a",
};

export const FALLBACK_COLOR = "#ff69b4"; // hot pink — easy to spot missing entries

export function getBlockColor(blockId: string): string {
  return blockColors[blockId] ?? FALLBACK_COLOR;
}
