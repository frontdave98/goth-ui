import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ALLOW = new Set([
  "MIT",
  "Apache-2.0",
  "BSD-2-Clause",
  "BSD-3-Clause",
  "ISC",
  "0BSD",
  "BlueOak-1.0.0",
  "Unlicense",
  "CC0-1.0",
  "CC-BY-4.0",
  "MPL-2.0",
  "Python-2.0",
]);

function normalize(license) {
  if (license == null) return "";
  if (typeof license === "string") return license.trim();
  if (typeof license === "object" && typeof license.type === "string") return license.type.trim();
  return "";
}

function allowed(expression) {
  const text = expression.replace(/\s+/g, " ").trim();
  if (text.startsWith("(") && text.endsWith(")")) return allowed(text.slice(1, -1));
  if (text.includes(" AND ")) return text.split(" AND ").every((part) => allowed(part.trim()));
  if (text.includes(" OR ")) return text.split(" OR ").some((part) => allowed(part.trim()));
  return ALLOW.has(text);
}

function walk(dir, found) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    if (entry === ".bin") continue;
    const path = join(dir, entry);
    const stat = statSync(path);
    if (!stat.isDirectory()) continue;
    const pkgPath = join(path, "package.json");
    if (existsSync(pkgPath)) {
      const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
      found.push({ name: pkg.name ?? entry, license: normalize(pkg.license), path: pkgPath });
    }
    if (entry.startsWith("@")) walk(path, found);
    else if (existsSync(join(path, "node_modules"))) walk(join(path, "node_modules"), found);
  }
}

const root = join(import.meta.dirname, "..");
const found = [];
walk(join(root, "node_modules"), found);

const bad = [];
for (const item of found) {
  if (!item.name || item.name === "goth-ui-workspace") continue;
  if (!item.license) {
    bad.push(`${item.name}: no license field (${item.path})`);
    continue;
  }
  if (!allowed(item.license)) bad.push(`${item.name}: ${item.license}`);
}

if (bad.length > 0) {
  process.stderr.write(`License check failed:\n${bad.map((line) => `- ${line}`).join("\n")}\n`);
  process.exit(1);
}

process.stdout.write(`License check passed for ${found.length} packages.\n`);
