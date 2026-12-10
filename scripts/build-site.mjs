import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const target = process.argv[2];
if (!target) {
  process.stderr.write("Usage: node scripts/build-site.mjs <apps/docs|examples/band>\n");
  process.exit(1);
}

const source = join(repo, target);
const dist = join(source, "dist");
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const cli = join(repo, "node_modules/@tailwindcss/cli/dist/index.mjs");
const compiled = spawnSync(
  process.execPath,
  [cli, "-i", join(source, "src/app.css"), "-o", join(dist, "styles.css"), "--minify"],
  { stdio: "inherit", cwd: repo },
);
if (compiled.status !== 0) process.exit(compiled.status ?? 1);

cpSync(join(source, "index.html"), join(dist, "index.html"));
cpSync(join(repo, "packages/core/dist/behaviors.js"), join(dist, "behaviors.js"));
process.stdout.write(`Built ${target} -> ${dist}\n`);
