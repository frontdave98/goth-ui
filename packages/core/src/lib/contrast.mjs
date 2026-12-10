/**
 * WCAG 2 contrast helpers. No dependencies.
 * Ratios use the relative-luminance formula from WCAG 2.x.
 */

const HEX = /^#([0-9a-fA-F]{6})$/;

export function isHex(value) {
  return typeof value === "string" && HEX.test(value);
}

export function hexToRgb(hex) {
  if (!isHex(hex)) {
    throw new Error(`Expected a 6-digit hex color, received ${JSON.stringify(hex)}.`);
  }
  const h = hex.slice(1);
  return [
    Number.parseInt(h.slice(0, 2), 16),
    Number.parseInt(h.slice(2, 4), 16),
    Number.parseInt(h.slice(4, 6), 16),
  ];
}

function channel(c) {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(foreground, background) {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

export function requiredRatio(size = "normal") {
  if (size === "large" || size === "ui") return 3;
  if (size === "normal") return 4.5;
  throw new Error(`Unknown contrast size "${size}". Use normal, large, or ui.`);
}

function rgbToHex(r, g, b) {
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${[clamp(r), clamp(g), clamp(b)].map((n) => n.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

function rgbToHsl(r, g, b) {
  const R = r / 255;
  const G = g / 255;
  const B = b / 255;
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === R) h = (G - B) / d + (G < B ? 6 : 0);
  else if (max === G) h = (B - R) / d + 2;
  else h = (R - G) / d + 4;
  return [h * 60, s, l];
}

function hslToRgb(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
  };
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}

/**
 * Suggest a foreground that meets the ratio by walking lightness toward
 * white and toward black. Deterministic. Returns null when the pair already
 * passes or no candidate within the step grid passes.
 */
export function suggestForeground(foreground, background, size = "normal") {
  const need = requiredRatio(size);
  if (contrastRatio(foreground, background) >= need) return null;
  const [r, g, b] = hexToRgb(foreground);
  const [h, s] = rgbToHsl(r, g, b);
  let best = null;
  let bestDistance = Infinity;
  for (let i = 0; i <= 100; i += 1) {
    const l = i / 100;
    const [rr, gg, bb] = hslToRgb(h, s, l);
    const hex = rgbToHex(rr, gg, bb);
    const ratio = contrastRatio(hex, background);
    if (ratio + 1e-9 < need) continue;
    const distance = Math.abs(l - rgbToHsl(r, g, b)[2]);
    if (distance < bestDistance - 1e-9) {
      bestDistance = distance;
      best = { hex, ratio: roundRatio(ratio) };
    }
  }
  return best;
}

export function roundRatio(ratio) {
  return Math.round(ratio * 100) / 100;
}

export function evaluatePair(foreground, background, size = "normal") {
  const ratio = contrastRatio(foreground, background);
  const required = requiredRatio(size);
  const pass = ratio + 1e-9 >= required;
  return {
    foreground,
    background,
    size,
    ratio: roundRatio(ratio),
    required,
    pass,
    suggestion: pass ? null : suggestForeground(foreground, background, size),
  };
}

/**
 * Text pairs that must clear 4.5:1 when both tokens exist.
 * UI pairs must clear 3:1 (non-text contrast for focus and control edges).
 * Optional pairs are skipped when a theme does not define the token.
 */
export const TEXT_PAIRS = [
  ["base-content", "base-100"],
  ["base-content", "base-200"],
  ["muted", "base-100"],
  ["muted", "base-200"],
  ["primary-content", "primary"],
  ["secondary-content", "secondary"],
  ["danger-content", "danger"],
  ["danger-text", "base-100"],
  ["danger-text", "base-200"],
  ["warning-content", "warning"],
  ["warning-text", "base-100"],
  ["warning-text", "base-200"],
  ["success-content", "success"],
  ["success-text", "base-100"],
  ["success-text", "base-200"],
  ["info-content", "info"],
  ["info-text", "base-100"],
  ["info-text", "base-200"],
  ["accent-text", "base-100"],
  ["accent-text", "base-200"],
  ["paper-content", "paper"],
  ["paper-muted", "paper"],
];

export const UI_PAIRS = [
  ["focus", "base-100"],
  ["focus", "base-200"],
  ["line", "base-100"],
  ["line", "base-200"],
];

export function evaluateTheme(colors) {
  const results = [];
  for (const [fg, bg] of TEXT_PAIRS) {
    if (colors[fg] == null || colors[bg] == null) continue;
    results.push({ role: "text", fgToken: fg, bgToken: bg, ...evaluatePair(colors[fg], colors[bg], "normal") });
  }
  for (const [fg, bg] of UI_PAIRS) {
    if (colors[fg] == null || colors[bg] == null) continue;
    results.push({ role: "ui", fgToken: fg, bgToken: bg, ...evaluatePair(colors[fg], colors[bg], "ui") });
  }
  return {
    pass: results.every((item) => item.pass),
    pairs: results,
  };
}
