import plugin from "tailwindcss/plugin";
import { readFileSync } from "node:fs";
import { layerToCssInJs, parseLayers } from "./css-to-object.mjs";

const css = readFileSync(new URL("./theme.css", import.meta.url), "utf8");
const layers = parseLayers(css);

// Tailwind v4 implements addComponents as addUtilities, which rejects
// at-rules such as @media. Registering the whole sheet with addBase keeps
// responsive rules in the same layer as the components they override.
// Later Tailwind utilities still win, because they live in the utilities layer.
export default plugin(({ addBase }) => {
  const rules = layers.flatMap((layer) => layerToCssInJs(layer.nodes));
  if (rules.length > 0) addBase(rules);
});
