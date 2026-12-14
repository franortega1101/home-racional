// Versión para abrir sin servidor (file://): todo el JS, CSS, fuentes e imágenes dentro de cada HTML.
// Genera local/index.html (menú), local/<versión>/index.html y local/<versión>/listo/index.html.
import { build } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const TMP = "local-tmp";
await build({
  configFile: "vite.config.ts",
  plugins: [viteSingleFile()],
  build: {
    outDir: TMP,
    emptyOutDir: true,
    assetsInlineLimit: 100_000_000,
    rollupOptions: { input: "index.html" },
  },
});

const menu = readFileSync(`${TMP}/index.html`, "utf8");
rmSync("local", { recursive: true, force: true });
mkdirSync("local", { recursive: true });
writeFileSync("local/index.html", menu);

const VERSIONS = { control: "Control", "test-a": "Test A", "test-b": "Test B" };
for (const [slug, label] of Object.entries(VERSIONS)) {
  mkdirSync(`local/${slug}/listo`, { recursive: true });
  const page = menu
    .replace('<html lang="es">', `<html lang="es" data-prototipo="${slug}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>Home - ${label}</title>`);
  writeFileSync(`local/${slug}/index.html`, page);
  const done = readFileSync(`${slug}/listo/index.html`, "utf8").replace('href="../"', 'href="../index.html"');
  writeFileSync(`local/${slug}/listo/index.html`, done);
}
rmSync(TMP, { recursive: true, force: true });
console.log("Listo: abre local/index.html en el navegador.");
