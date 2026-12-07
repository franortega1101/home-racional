import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const src = (path: string) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

// Sitio de varias páginas: menú en la raíz y, por versión, su inicio y su pantalla final (`<versión>/listo/`),
// que Useberry necesita como links reales sin `#`.
const page = (path: string) => fileURLToPath(new URL(`./${path}`, import.meta.url));

export default defineConfig({
  base: "./",
  plugins: [tailwindcss(), react()],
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
    outDir: "dist",
    rollupOptions: {
      input: {
        menu: page("index.html"),
        control: page("control/index.html"),
        "control-listo": page("control/listo/index.html"),
        "test-a": page("test-a/index.html"),
        "test-a-listo": page("test-a/listo/index.html"),
        "test-b": page("test-b/index.html"),
        "test-b-listo": page("test-b/listo/index.html"),
      },
    },
  },
});
