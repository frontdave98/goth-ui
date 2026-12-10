import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const from = join(root, "src/generated");
const to = join(root, "dist/generated");
mkdirSync(to, { recursive: true });
for (const name of ["catalog.json", "contrast.mjs", "theme-css.mjs"]) {
  copyFileSync(join(from, name), join(to, name));
}
