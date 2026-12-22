import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@/components/Layout": path.resolve(__dirname, "src/components/Layout.tsx"),
      "@/components": path.resolve(__dirname, "src/layouts/components"),
      "@/partials": path.resolve(__dirname, "src/layouts/partials"),
      "@/helpers": path.resolve(__dirname, "src/layouts/helpers"),
      "@/shortcodes": path.resolve(__dirname, "src/layouts/shortcodes"),
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    host: true,
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
