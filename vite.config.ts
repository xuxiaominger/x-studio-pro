import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import webExtension from "vite-plugin-web-extension";
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    webExtension({
      manifest: () => ({
        manifest_version: 3,
        name: "X Studio Pro",
        version: "1.0.0",
        description: "Professional AI-enhanced writing layer for X Articles",
        permissions: ["storage", "activeTab", "scripting", "notifications"],
        host_permissions: ["https://x.com/*", "https://twitter.com/*"],
        icons: {
          "16": "icons/icon16.png",
          "48": "icons/icon48.png",
          "128": "icons/icon128.png",
        },
        action: {
          default_title: "X Studio Pro",
        },
        options_ui: {
          page: "src/options/index.html",
          open_in_tab: true,
        },
        content_scripts: [
          {
            matches: ["https://x.com/*", "https://twitter.com/*"],
            js: ["src/content/index.tsx"],
            run_at: "document_idle",
          },
        ],
        background: {
          service_worker: "src/background/index.ts",
          type: "module",
        },
        web_accessible_resources: [
          {
            resources: ["assets/*", "icons/*"],
            matches: ["https://x.com/*", "https://twitter.com/*"],
          },
        ],
      }),
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: false,
  },
});
