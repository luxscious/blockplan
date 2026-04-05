import express from "express";
import { voxelsRouter } from "./routes/voxels";
import { exportSchemRouter } from "./routes/exportSchem";

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "blockplan-backend" });
});

// Stub routes
app.use("/api/voxels", voxelsRouter);
app.use("/api/export-schem", exportSchemRouter);

app.listen(PORT, () => {
  console.log(`BlockPlan backend running on http://localhost:${PORT}`);
  console.log(`  GET  /health`);
  console.log(`  POST /api/voxels      (501 stub)`);
  console.log(`  POST /api/export-schem (501 stub)`);
});
