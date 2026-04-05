import { Router } from "express";
import type { Request, Response } from "express";

export const exportSchemRouter = Router();

exportSchemRouter.post("/", (_req: Request, res: Response) => {
  res.status(501).json({
    error: "Not implemented",
    message: ".schem export is not yet implemented.",
  });
});
