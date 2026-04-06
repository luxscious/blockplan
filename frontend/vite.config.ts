import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import path from "path";

export default defineConfig({
  plugins: [react(), vanillaExtractPlugin()],
  resolve: {
    alias: {
      "@blockplan/shared": path.resolve(__dirname, "../shared"),
      buffer: "buffer",
    },
  },
  define: {
    "global": "globalThis",
  },
});
