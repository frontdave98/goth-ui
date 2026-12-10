/**
 * Render theme tokens to CSS custom properties.
 * Token values are emitted verbatim, so callers must only pass values that
 * were authored in this repo or that passed the create_theme validator.
 */

export const COLOR_KEYS = [
  "base-100",
  "base-200",
  "base-300",
  "base-content",
  "muted",
  "primary",
  "primary-content",
  "secondary",
  "secondary-content",
  "accent",
  "accent-text",
  "focus",
  "line",
  "danger",
  "danger-content",
  "danger-text",
  "warning",
  "warning-content",
  "warning-text",
  "success",
  "success-content",
  "success-text",
  "info",
  "info-content",
  "info-text",
  "paper",
  "paper-content",
  "paper-muted",
  "rule",
];

export const FONT_KEYS = ["display", "heading", "body", "mono", "sticker", "companion"];
export const RADIUS_KEYS = ["box", "field", "badge"];

/** Flat CSS variables, in the order they are written. */
export const TOKEN_ORDER = [
  ...COLOR_KEYS.map((key) => `--color-${key}`),
  ...FONT_KEYS.map((key) => `--font-${key}`),
  ...RADIUS_KEYS.map((key) => `--radius-${key}`),
  "--border-width",
  "--border-style",
  "--grain-opacity",
  "--motion-flicker",
  "--sticker-rotate",
  "--divider-gap",
  "--texture-grain",
  "--texture-vignette",
  "--texture-wash",
  "--texture-wash-size",
  "--clip-card",
  "--shadow-style",
  "--shadow-btn",
  "--shadow-relic",
  "--hero-image",
  "--ornament-mark",
  "--divider-mask",
];

const UNSAFE = /[;{}]|<\//;

export function assertSafeValue(value, key) {
  if (typeof value !== "string" || value.length === 0 || value.length > 4000) {
    throw new Error(`Token ${key} has an empty or oversized value.`);
  }
  if (UNSAFE.test(value)) {
    throw new Error(`Token ${key} contains a character that cannot be emitted into CSS.`);
  }
}

export function flattenTheme(theme) {
  const tokens = {};
  for (const key of COLOR_KEYS) {
    if (theme.colors[key] != null) tokens[`--color-${key}`] = theme.colors[key];
  }
  for (const key of FONT_KEYS) {
    tokens[`--font-${key}`] = theme.fonts[key];
  }
  for (const key of RADIUS_KEYS) {
    tokens[`--radius-${key}`] = theme.radius[key];
  }
  tokens["--border-width"] = theme.border.width;
  tokens["--border-style"] = theme.border.style;
  for (const [key, value] of Object.entries(theme.effects)) {
    tokens[`--${key}`] = value;
  }
  for (const [key, value] of Object.entries(tokens)) assertSafeValue(value, key);
  return tokens;
}

export function renderThemeBlock(id, tokens, { includeRoot = false } = {}) {
  if (!/^[a-z][a-z0-9-]{0,40}$/.test(id)) {
    throw new Error(`Theme id "${id}" is not a safe CSS identifier.`);
  }
  const selector = includeRoot ? `:root,\n[data-theme="${id}"]` : `[data-theme="${id}"]`;
  const lines = [];
  const seen = new Set();
  for (const key of TOKEN_ORDER) {
    if (tokens[key] == null) continue;
    assertSafeValue(tokens[key], key);
    lines.push(`  ${key}: ${tokens[key]};`);
    seen.add(key);
  }
  for (const key of Object.keys(tokens).sort()) {
    if (seen.has(key)) continue;
    assertSafeValue(tokens[key], key);
    lines.push(`  ${key}: ${tokens[key]};`);
  }
  return `${selector} {\n${lines.join("\n")}\n}`;
}

export function renderAllThemes(themes) {
  return themes
    .map((theme, index) => renderThemeBlock(theme.id, theme.tokens, { includeRoot: index === 0 }))
    .join("\n\n");
}
