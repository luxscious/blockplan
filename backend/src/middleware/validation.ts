// Zod validation middleware — wired so validation is tested early.
// Usage: router.post("/", validateBody(SomeZodSchema), handler)

import type { Request, Response, NextFunction } from "express";
import type { ZodSchema } from "zod";

export function validateBody(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({ error: "Validation failed", issues: result.error.issues });
      return;
    }
    req.body = result.data;
    next();
  };
}
