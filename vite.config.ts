import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const src = (path: string) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

// mode "single": genera dist-single/index.html con todo adentro (JS, CSS y fuentes),
// para abrirlo directo en el navegador sin servidor.
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [tailwindcss(), react(), ...(mode === "single" ? [viteSingleFile()] : [])],
  resolve: {
    alias: [
      { find: /^@racional\/api\/(.*)$/, replacement: src("api/$1/index.ts") },
      { find: "@racional/ui", replacement: src("ui/index.ts") },
      { find: "@tanstack/react-router", replacement: src("shims/router.tsx") },
      { find: "@tanstack/react-query", replacement: src("shims/react-query.tsx") },
      { find: /^@tanstack\/react-start(\/server)?$/, replacement: src("shims/react-start.ts") },
      { find: "@racional/integrations/firebase", replacement: src("shims/integrations-firebase.ts") },
      { find: "@racional/integrations/posthog", replacement: src("shims/integrations-posthog.ts") },
      { find: "@racional/integrations/webauthn/schemas", replacement: src("shims/webauthn/domain/schemas.ts") },
      { find: "@racional/integrations/webauthn", replacement: src("shims/webauthn/index.ts") },
      { find: "firebase/auth", replacement: src("shims/firebase-auth.ts") },
      { find: /^@\//, replacement: src("") },
    ],
  },
  build: {
    outDir: mode === "single" ? "dist-single" : "dist",
    assetsInlineLimit: mode === "single" ? 100_000_000 : 4096,
  },
}));
