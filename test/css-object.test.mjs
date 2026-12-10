import assert from "node:assert/strict";
import test from "node:test";
import { layerToCssInJs, parseLayers } from "../packages/core/src/lib/css-to-object.mjs";

const sample = `
/* header */
@layer base {
  :root,
  [data-theme="gothic"] {
    --color-base-100: #0B0709;
    --shadow-relic: inset 0 0 0 1px var(--color-line), inset 0 0 0 8px color-mix(in srgb, var(--color-line) 70%, transparent);
  }
  @keyframes goth-flicker {
    0%, 100% { opacity: 0.22; }
    48% { opacity: 0.05; }
  }
  @media (prefers-reduced-motion: reduce) {
    body::before { display: none; }
  }
}
@layer components {
  .btn { display: inline-flex; color: #F5EDE0; }
  .btn:focus-visible { outline: 2px solid #C2A25A; }
}
`;

test("parser keeps layers, keyframes, media, and parenthesized values", () => {
  const layers = parseLayers(sample);
  assert.deepEqual(layers.map((layer) => layer.name), ["base", "components"]);
  const base = layerToCssInJs(layers[0].nodes);
  const joined = JSON.stringify(base);
  assert.match(joined, /color-mix\(in srgb/);
  assert.match(joined, /@keyframes goth-flicker/);
  assert.match(joined, /prefers-reduced-motion/);
  const keyframes = base.find((rule) => rule["@keyframes goth-flicker"]);
  assert.equal(Object.keys(keyframes["@keyframes goth-flicker"]).length, 2);
  const components = layerToCssInJs(layers[1].nodes);
  assert.equal(components[0][".btn"].display, "inline-flex");
});
