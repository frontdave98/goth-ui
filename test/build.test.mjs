import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { parseLayers } from "../packages/core/src/lib/css-to-object.mjs";

const root = join(import.meta.dirname, "..");

test("generated theme stylesheet parses and carries every theme", () => {
  const css = readFileSync(join(root, "packages/core/dist/theme.css"), "utf8");
  const layers = parseLayers(css);
  assert.deepEqual(layers.map((layer) => layer.name).sort(), ["base", "components"]);
  for (const id of ["gothic", "band", "vintage", "noir"]) {
    assert.match(css, new RegExp(`data-theme="${id}"`));
  }
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /@keyframes goth-flicker/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\.btn\b/);
  assert.match(css, /\.tracklist\b/);
  assert.match(css, /\.tour-card\b/);
  assert.match(css, /\.hero-title\b/);
});

test("Tailwind compiles the plugin into a stylesheet", () => {
  const out = join(mkdtempSync(join(tmpdir(), "goth-ui-")), "out.css");
  const cli = join(root, "node_modules/@tailwindcss/cli/dist/index.mjs");
  const result = spawnSync(
    process.execPath,
    [cli, "-i", join(root, "test/fixtures/app.css"), "-o", out],
    { cwd: root, encoding: "utf8" },
  );
  assert.equal(result.status, 0, result.stderr);
  const css = readFileSync(out, "utf8");
  assert.match(css, /\.btn\b/);
  assert.match(css, /#0B0709/i);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /goth-flicker/);
  assert.match(css, /focus-visible/);
});
