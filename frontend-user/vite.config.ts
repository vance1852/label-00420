import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      {
        find: "sim-ui/dist/style.css",
        replacement: resolve(
          __dirname,
          "../packages/sim-ui/src/styles/index.css",
        ),
      },
      {
        find: "sim-ui",
        replacement: resolve(__dirname, "../packages/sim-ui/src/index.ts"),
      },
      {
        find: "@",
        replacement: resolve(__dirname, "src"),
      },
    ],
    dedupe: ["vue"],
  },
  server: {
    port: 5173,
    open: true,
  },
});
