import catalogJson from "./generated/catalog.json" with { type: "json" };
import { evaluatePair, evaluateTheme, isHex } from "./generated/contrast.mjs";
import { COLOR_KEYS, renderThemeBlock } from "./generated/theme-css.mjs";
import { SCAFFOLD_CSS, scaffoldHtml, type ScaffoldContent } from "./html.js";
import type { Catalog, CatalogComponent, CatalogTheme } from "./types.js";

const catalog = catalogJson as Catalog;

export class ToolError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ToolError";
  }
}

const THEME_IDS = catalog.themes.map((theme) => theme.id);
const BUILTIN = new Set(THEME_IDS);
const COLOR_KEY_SET = new Set<string>(COLOR_KEYS);

const NON_COLOR = new Set([
  "font-display",
  "font-heading",
  "font-body",
  "font-mono",
  "font-sticker",
  "font-companion",
  "radius-box",
  "radius-field",
  "radius-badge",
  "border-width",
  "border-style",
  "grain-opacity",
  "sticker-rotate",
  "motion-flicker",
]);

const THEME_NAME = /^[a-z][a-z0-9-]{0,40}$/;
const LENGTH = /^(?:0|[1-9]\d{0,2})(?:\.\d+)?(?:px|rem|em)$/;
const ANGLE = /^-?(?:0|[1-9]\d{0,2})(?:\.\d+)?deg$/;
const OPACITY = /^(?:0|1|0\.\d{1,3})$/;
const BORDER_STYLE = /^(?:solid|double|dashed|dotted|none)$/;
const FONT = /^[a-zA-Z0-9 ,"'.()-]+$/;
const UNSAFE = /[;{}\\]|url\s*\(|expression\s*\(|\/\*|\*\//i;

export interface ListComponentsInput {
  category?: string;
}

export interface GetComponentInput {
  name: string;
  theme?: string;
}

export interface GetThemeInput {
  theme: string;
}

export interface CreateThemeInput {
  name: string;
  base: string;
  overrides?: Record<string, string>;
}

export interface ScaffoldInput {
  template: "band-landing" | "tour-page" | "merch-store";
  theme: string;
  content?: Partial<ScaffoldContent>;
}

export interface ContrastInput {
  foreground: string;
  background: string;
  size?: "normal" | "large" | "ui";
}

function themeById(id: string): CatalogTheme {
  const theme = catalog.themes.find((item) => item.id === id);
  if (!theme) {
    throw new ToolError(`Unknown theme "${id}". Known themes: ${THEME_IDS.join(", ")}.`);
  }
  return theme;
}

function componentByName(name: string): CatalogComponent {
  const component = catalog.components.find((item) => item.name === name);
  if (!component) {
    const names = catalog.components.map((item) => item.name).join(", ");
    throw new ToolError(`Unknown component "${name}". Known components: ${names}.`);
  }
  return component;
}

function colorsFromTokens(tokens: Record<string, string>): Record<string, string> {
  const colors: Record<string, string> = {};
  for (const [key, value] of Object.entries(tokens)) {
    if (key.startsWith("--color-")) colors[key.slice("--color-".length)] = value;
  }
  return colors;
}

function canonicalToken(rawKey: string): string {
  let key = rawKey.trim();
  if (key.startsWith("--")) key = key.slice(2);
  if (key.startsWith("color-")) {
    const rest = key.slice("color-".length);
    if (COLOR_KEY_SET.has(rest)) return `--color-${rest}`;
  } else if (COLOR_KEY_SET.has(key)) {
    return `--color-${key}`;
  }
  if (NON_COLOR.has(key)) return `--${key}`;
  throw new ToolError(
    `Cannot override "${rawKey}". Colors use names like primary or --color-primary. Also allowed: ${[...NON_COLOR].join(", ")}. Texture, shadow, and clip-path tokens stay with the base theme.`,
  );
}

function validateOverride(token: string, value: string): void {
  if (typeof value !== "string" || value.length === 0 || value.length > 240 || UNSAFE.test(value)) {
    throw new ToolError(`Override for ${token} is empty, too long, or contains CSS that create_theme will not emit.`);
  }
  if (token.startsWith("--color-")) {
    if (!isHex(value)) throw new ToolError(`${token} must be a 6-digit hex color such as #5B2A86.`);
    return;
  }
  if (token.startsWith("--font-")) {
    if (!FONT.test(value)) throw new ToolError(`${token} must be a font-family list without URLs or escapes.`);
    return;
  }
  if (token.startsWith("--radius-") || token === "--border-width") {
    if (!LENGTH.test(value)) throw new ToolError(`${token} must be a length such as 0px, 2px, or 0.25rem.`);
    return;
  }
  if (token === "--border-style") {
    if (!BORDER_STYLE.test(value)) throw new ToolError(`${token} must be solid, double, dashed, dotted, or none.`);
    return;
  }
  if (token === "--grain-opacity") {
    if (!OPACITY.test(value)) throw new ToolError(`${token} must be a number from 0 to 1, such as 0.12.`);
    return;
  }
  if (token === "--sticker-rotate") {
    if (!ANGLE.test(value)) throw new ToolError(`${token} must be an angle such as -2deg or 0deg.`);
    return;
  }
  if (token === "--motion-flicker") {
    if (value !== "none") throw new ToolError('motion-flicker can only be set to "none" through create_theme.');
    return;
  }
  throw new ToolError(`Token ${token} cannot be overridden.`);
}

function cleanText(value: string | undefined, fallback: string): string {
  const raw = (value ?? fallback).replace(/[\u0000-\u001F\u007F]/g, "");
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

export function listComponents(input: ListComponentsInput = {}) {
  const category = input.category;
  if (category != null && !catalog.categories.includes(category)) {
    throw new ToolError(
      `Unknown category "${category}". Known categories: ${catalog.categories.join(", ")}.`,
    );
  }
  const components = catalog.components
    .filter((item) => (category == null ? true : item.category === category))
    .map((item) => ({
      name: item.name,
      title: item.title,
      category: item.category,
      priority: item.priority,
      description: item.description,
      classes: item.classes,
    }))
    .sort((a, b) => a.priority.localeCompare(b.priority) || a.name.localeCompare(b.name));
  return {
    name: catalog.name,
    version: catalog.version,
    category: category ?? null,
    components,
  };
}

export function getComponent(input: GetComponentInput) {
  const component = componentByName(input.name);
  const theme = input.theme == null ? null : themeById(input.theme);
  const snippet = theme == null ? component.snippet : `<div data-theme="${theme.id}">\n${component.snippet}\n</div>`;
  return {
    version: catalog.version,
    name: component.name,
    title: component.title,
    category: component.category,
    priority: component.priority,
    description: component.description,
    classes: component.classes,
    accessibility: component.accessibility,
    theme: theme == null ? null : { id: theme.id, name: theme.name, description: theme.description },
    snippet,
    note:
      theme == null
        ? "Put data-theme on an ancestor. The classes do not change between themes; the tokens do."
        : `Snippet is wrapped in data-theme="${theme.id}". Display faces are for .hero-title and .font-display only.`,
  };
}

export function listThemes() {
  return {
    name: catalog.name,
    version: catalog.version,
    themes: catalog.themes.map((theme) => ({
      id: theme.id,
      name: theme.name,
      segment: theme.segment,
      description: theme.description,
    })),
  };
}

export function getThemeTokens(input: GetThemeInput) {
  const theme = themeById(input.theme);
  const contrast = evaluateTheme(colorsFromTokens(theme.tokens));
  return {
    version: catalog.version,
    theme: theme.id,
    name: theme.name,
    segment: theme.segment,
    description: theme.description,
    decorative: theme.decorative,
    tokens: theme.tokens,
    css: renderThemeBlock(theme.id, theme.tokens, { includeRoot: false }),
    contrast: {
      pass: contrast.pass,
      failures: contrast.pairs.filter((pair) => !pair.pass),
    },
  };
}

export function createTheme(input: CreateThemeInput) {
  const name = input.name.trim();
  if (!THEME_NAME.test(name)) {
    throw new ToolError('Theme name must match /^[a-z][a-z0-9-]{0,40}$/, for example "gothic-violet".');
  }
  if (BUILTIN.has(name)) {
    throw new ToolError(`${name} is a built-in theme. Choose a new name such as ${name}-custom.`);
  }
  const base = themeById(input.base);
  const overrides = input.overrides ?? {};
  const entries = Object.entries(overrides);
  if (entries.length > 40) throw new ToolError("At most 40 overrides are accepted.");
  const tokens: Record<string, string> = { ...base.tokens };
  const applied: Record<string, string> = {};
  for (const [key, value] of entries) {
    const token = canonicalToken(key);
    validateOverride(token, value);
    tokens[token] = value;
    applied[token] = value;
  }
  const contrast = evaluateTheme(colorsFromTokens(tokens));
  const css = `/* Goth UI derived theme "${name}" from "${base.id}". Contrast ${contrast.pass ? "passes" : "FAILS"} WCAG AA. This tool does not write files. */\n${renderThemeBlock(name, tokens)}`;
  return {
    version: catalog.version,
    name,
    base: base.id,
    overrides: applied,
    pass: contrast.pass,
    pairs: contrast.pairs,
    css,
  };
}

export function scaffoldPage(input: ScaffoldInput) {
  themeById(input.theme);
  const content: ScaffoldContent = {
    bandName: cleanText(input.content?.bandName, "Hollow Choir").slice(0, 80),
    album: cleanText(input.content?.album, "Ash Reliquary").slice(0, 80),
    blurb: cleanText(input.content?.blurb, "A winter mass for electric guitar.").slice(0, 400),
    city: cleanText(input.content?.city, "Jakarta").slice(0, 80),
  };
  return {
    version: catalog.version,
    template: input.template,
    theme: input.theme,
    css: SCAFFOLD_CSS,
    html: scaffoldHtml(input.template, input.theme, catalog.fontsHref, content),
    notes:
      "Save css as app.css and compile it with the Tailwind CSS v4 CLI. Link the output as ./styles.css. Class names come from Goth UI; do not invent new ones. Load goth-ui/behaviors.js for the navbar, dialog, and tabs.",
  };
}

export function checkContrast(input: ContrastInput) {
  if (!isHex(input.foreground) || !isHex(input.background)) {
    throw new ToolError("foreground and background must be 6-digit hex colors such as #E8DFD0 and #0B0709.");
  }
  const size = input.size ?? "normal";
  return evaluatePair(input.foreground, input.background, size);
}

export function catalogVersion(): string {
  return catalog.version;
}
