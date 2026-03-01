import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { wuchale } from "@wuchale/vite-plugin";

export default defineConfig({
  plugins: [wuchale(), sveltekit(), tailwindcss()],
  worker: {
    format: "es",
  },
  server: {
    host: "localhost",
    port: 5173,
    strictPort: true,
  },
  css: {
    transformer: "lightningcss",
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});
