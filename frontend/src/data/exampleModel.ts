import type { ApartmentModel } from "@blockplan/shared/schema/apartmentModel";

// A simple rectangular apartment: 10m wide × 8m deep, 3m tall.
// Walls: South, North, West, East
// South wall has a door (centered), East wall has two windows.

export const exampleModel: ApartmentModel = {
  id: "example-apartment-01",
  name: "Example Apartment",
  walls: [
    // South wall: (0,0) → (10,0)
    {
      id: "wall-south",
      start: { x: 0, z: 0 },
      end: { x: 10, z: 0 },
      height: 3,
      thickness: 0.2,
      openings: [
        {
          id: "door-south",
          type: "door",
          offsetFromStart: 4.5, // centered: 4.5m from start
          width: 1.0,
          bottomOffset: 0,
          height: 2.1,
        },
      ],
    },
    // North wall: (10,8) → (0,8)
    {
      id: "wall-north",
      start: { x: 10, z: 8 },
      end: { x: 0, z: 8 },
      height: 3,
      thickness: 0.2,
      openings: [],
    },
    // West wall: (0,8) → (0,0)
    {
      id: "wall-west",
      start: { x: 0, z: 8 },
      end: { x: 0, z: 0 },
      height: 3,
      thickness: 0.2,
      openings: [
        {
          id: "window-west",
          type: "window",
          offsetFromStart: 2.5,
          width: 1.5,
          bottomOffset: 0.9,
          height: 1.2,
        },
      ],
    },
    // East wall: (10,0) → (10,8)
    {
      id: "wall-east",
      start: { x: 10, z: 0 },
      end: { x: 10, z: 8 },
      height: 3,
      thickness: 0.2,
      openings: [
        {
          id: "window-east-1",
          type: "window",
          offsetFromStart: 1.5,
          width: 1.5,
          bottomOffset: 0.9,
          height: 1.2,
        },
        {
          id: "window-east-2",
          type: "window",
          offsetFromStart: 5.0,
          width: 1.5,
          bottomOffset: 0.9,
          height: 1.2,
        },
      ],
    },
  ],
  rooms: [
    {
      id: "room-main",
      label: "Living Area",
      vertices: [
        { x: 0, z: 0 },
        { x: 10, z: 0 },
        { x: 10, z: 8 },
        { x: 0, z: 8 },
      ],
    },
  ],
  buildSettings: {
    scale: 1,
    wallThickness: 1,
    floorHeight: 1,
  },
  palette: {
    wall: "minecraft:stone_bricks",
    floor: "minecraft:oak_planks",
    window: "minecraft:glass",
    door: "minecraft:oak_door",
  },
};
