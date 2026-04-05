import { Router } from "express";
import { ApartmentModelSchema } from "@blockplan/shared/schema/apartmentModel";
import type { Request, Response } from "express";

export const voxelsRouter = Router();

voxelsRouter.post("/", (req: Request, res: Response) => {
  // Validate input with Zod (middleware wired early so validation is tested)
  const result = ApartmentModelSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: "Invalid model", issues: result.error.issues });
    return;
  }

  // 501 stub — backend generation not yet implemented
  res.status(501).json({
    error: "Not implemented",
    message:
      "Backend voxel generation is not yet implemented. Use frontend generation (lib/voxelGenerator.ts) for v1 preview.",
  });
});
