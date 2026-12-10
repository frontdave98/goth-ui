import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { themes } from "../src/tokens.mjs";
import { components, categories } from "../src/catalog.mjs";
import { GOOGLE_FONTS_HREF, FONT_FAMILIES } from "../src/fonts.mjs";
import { flattenTheme, renderAllThemes } from "../src/lib/theme-css.mjs";
import { evaluateTheme } from "../src/lib/contrast.mjs";
import { parseLayers } from "../src/lib/css-to-object.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const coreRoot = join(here, "..");
const repoRoot = join(coreRoot, "..", "..");
const dist = join(coreRoot, "dist");
const generated = join(repoRoot, "packages/mcp/src/generated");
const pkg = JSON.parse(readFileSync(join(coreRoot, "package.json"), "utf8"));

mkdirSync(dist, { recursive: true });
mkdirSync(generated, { recursive: true });

const flatThemes = themes.map((theme) => {
  const tokens = flattenTheme(theme);
  const colors = theme.colors;
  const contrast = evaluateTheme(colors);
  if (!contrast.pass) {
    const failed = contrast.pairs.filter((pair) => !pair.pass);
    throw new Error(`Theme ${theme.id} fails contrast: ${JSON.stringify(failed, null, 2)}`);
  }
  return {
    id: theme.id,
    name: theme.name,
    segment: theme.segment,
    description: theme.description,
    decorative: theme.decorative,
    tokens,
    colors,
  };
});

const tokenCss = renderAllThemes(flatThemes.map((theme) => ({ id: theme.id, tokens: theme.tokens })));
const baseCss = readFileSync(join(coreRoot, "src/css/base.css"), "utf8").trim();
const componentCss = readFileSync(join(coreRoot, "src/css/components.css"), "utf8").trim();
const themeCss = `/* Goth UI ${pkg.version}. Generated from packages/core/src. Do not edit. */\n@layer base {\n${tokenCss}\n\n${baseCss}\n}\n\n@layer components {\n${componentCss}\n}\n`;

parseLayers(themeCss);
writeFileSync(join(dist, "theme.css"), themeCss);
copyFileSync(join(coreRoot, "src/plugin.mjs"), join(dist, "plugin.js"));
copyFileSync(join(coreRoot, "src/lib/css-to-object.mjs"), join(dist, "css-to-object.mjs"));
copyFileSync(join(coreRoot, "src/behaviors.js"), join(dist, "behaviors.js"));

const catalog = {
  name: "goth-ui",
  version: pkg.version,
  fontsHref: GOOGLE_FONTS_HREF,
  fontFamilies: FONT_FAMILIES,
  categories,
  themes: flatThemes.map((theme) => ({
    id: theme.id,
    name: theme.name,
    segment: theme.segment,
    description: theme.description,
    decorative: theme.decorative,
    tokens: theme.tokens,
  })),
  components,
};

writeFileSync(join(dist, "catalog.json"), `${JSON.stringify(catalog, null, 2)}\n`);
writeFileSync(join(generated, "catalog.json"), `${JSON.stringify(catalog, null, 2)}\n`);
copyFileSync(join(coreRoot, "src/lib/contrast.mjs"), join(generated, "contrast.mjs"));
copyFileSync(join(coreRoot, "src/lib/theme-css.mjs"), join(generated, "theme-css.mjs"));

console.log(`goth-ui ${pkg.version}: wrote theme.css, plugin, and MCP catalog.`);
