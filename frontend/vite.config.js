import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  // Source assets are copied verbatim into backend/static/dist for Django {% static %}.
  publicDir: fileURLToPath(new URL("src/assets", import.meta.url)),
  build: {
    outDir: fileURLToPath(new URL("../backend/static/dist", import.meta.url)),
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      input: { main: fileURLToPath(new URL("src/main.js", import.meta.url)) },
      output: {
        entryFileNames: "assets/[name].js",
        assetFileNames: "assets/[name][extname]",
      },
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
});
