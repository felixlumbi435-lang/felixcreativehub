// @lovable.dev/vite-tanstack-config includes tanstackStart, nitro (cloudflare),
// tailwindcss, tsConfigPaths, VITE_* env injection and the @ path alias.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    ...(process.env.GITHUB_PAGES ? { prerender: { enabled: true, crawlLinks: true } } : {}),
  },
  vite: {
    base: process.env.GITHUB_PAGES ? (process.env.BASE_PATH ? process.env.BASE_PATH + "/" : "/") : "/",
  },
});
