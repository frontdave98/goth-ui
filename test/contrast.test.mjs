import assert from "node:assert/strict";
import test from "node:test";
import { contrastRatio, evaluateTheme, roundRatio } from "../packages/core/src/lib/contrast.mjs";
import { themes } from "../packages/core/src/tokens.mjs";

test("relative luminance matches the brief's published ratios", () => {
  const samples = [
    ["#E8DFD0", "#0B0709", 15.16],
    ["#B9AD9F", "#0B0709", 9.1],
    ["#F5EDE0", "#8E1B2B", 7.72],
    ["#C2A25A", "#0B0709", 8.21],
    ["#E0707E", "#0B0709", 6.47],
    ["#F2EFE6", "#121212", 16.29],
    ["#111111", "#E9E4D4", 14.85],
    ["#FFFFFF", "#C8200E", 5.72],
    ["#2B1D12", "#EFE3C8", 12.81],
    ["#F2F2F2", "#0A0A0A", 17.68],
    ["#F2F2F2", "#B3121F", 6.21],
    ["#FF4B57", "#0A0A0A", 6.03],
  ];
  for (const [fg, bg, expected] of samples) {
    assert.ok(Math.abs(roundRatio(contrastRatio(fg, bg)) - expected) < 0.02, `${fg} on ${bg}`);
  }
});

test("every theme clears its text and UI pairs", () => {
  for (const theme of themes) {
    const report = evaluateTheme(theme.colors);
    const failed = report.pairs.filter((pair) => !pair.pass);
    assert.equal(
      failed.length,
      0,
      `${theme.id} failed: ${failed.map((pair) => `${pair.fgToken}/${pair.bgToken} ${pair.ratio}`).join(", ")}`,
    );
  }
});

test("decorative colors are named and are not used as text tokens", () => {
  for (const theme of themes) {
    assert.ok(theme.decorative.includes("base-300"));
    assert.equal(theme.colors["base-content"] === theme.colors["base-300"], false);
  }
});
