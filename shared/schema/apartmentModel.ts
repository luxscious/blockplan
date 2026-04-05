import { z } from "zod";

// ── Geometry ─────────────────────────────────────────────────────────────────

export const Vec2Schema = z.object({
  x: z.number(),
  z: z.number(),
});

export const Vec3Schema = z.object({
  x: z.number(),
  y: z.number(),
  z: z.number(),
});

// An opening in a wall (door or window)
export const OpeningSchema = z.object({
  id: z.string(),
  type: z.enum(["door", "window"]),
  offsetFromStart: z.number().min(0), // metres from wall.start along the wall
  width: z.number().positive(),        // metres
  bottomOffset: z.number().min(0),     // metres above floor (0 = floor-level door)
  height: z.number().positive(),       // metres
});

export type Opening = z.infer<typeof OpeningSchema>;

// A wall segment
export const WallSchema = z.object({
  id: z.string(),
  start: Vec2Schema,
  end: Vec2Schema,
  height: z.number().positive().default(3),     // metres
  thickness: z.number().positive().default(0.2), // metres
  openings: z.array(OpeningSchema).default([]),
});

export type Wall = z.infer<typeof WallSchema>;

// A room polygon (for future floor-fill logic)
export const RoomSchema = z.object({
  id: z.string(),
  label: z.string().optional(),
  vertices: z.array(Vec2Schema).min(3),
});

export type Room = z.infer<typeof RoomSchema>;

// ── Build settings ────────────────────────────────────────────────────────────

export const BuildSettingsSchema = z.object({
  scale: z.number().positive().default(1), // metres per voxel
  wallThickness: z.number().positive().int().default(1), // voxels
  floorHeight: z.number().positive().int().default(1),   // voxels (floor slab)
});

export type BuildSettings = z.infer<typeof BuildSettingsSchema>;

// ── Palette ───────────────────────────────────────────────────────────────────

export const PaletteSchema = z.object({
  wall: z.string().default("minecraft:stone_bricks"),
  floor: z.string().default("minecraft:oak_planks"),
  window: z.string().default("minecraft:glass"),
  door: z.string().default("minecraft:oak_door"),
  ceiling: z.string().optional(), // deferred — not used in v1
});

export type Palette = z.infer<typeof PaletteSchema>;

// ── Root model ────────────────────────────────────────────────────────────────

export const ApartmentModelSchema = z.object({
  id: z.string(),
  name: z.string(),
  walls: z.array(WallSchema).min(1),
  rooms: z.array(RoomSchema).default([]),
  buildSettings: BuildSettingsSchema.default({}),
  palette: PaletteSchema.default({}),
});

export type ApartmentModel = z.infer<typeof ApartmentModelSchema>;
