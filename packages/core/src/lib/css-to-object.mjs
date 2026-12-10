/**
 * Parse the Goth UI stylesheet into the object shape Tailwind's plugin
 * `addBase` / `addComponents` helpers accept. The grammar is the subset we
 * generate: comments, qualified rules, and block at-rules (@layer, @media,
 * @keyframes). Values may contain quotes, parentheses, and commas.
 */

export function stripComments(css) {
  let out = "";
  let quote = null;
  for (let i = 0; i < css.length; i += 1) {
    const c = css[i];
    if (quote) {
      out += c;
      if (c === "\\") {
        if (i + 1 < css.length) out += css[(i += 1)];
        continue;
      }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") {
      quote = c;
      out += c;
      continue;
    }
    if (c === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      if (end === -1) throw new Error("Unclosed CSS comment.");
      i = end + 1;
      out += " ";
      continue;
    }
    out += c;
  }
  if (quote) throw new Error("Unclosed string in CSS.");
  return out;
}

function parseList(css, start, stopChar) {
  const nodes = [];
  let i = start;
  const n = css.length;

  const skipSpace = () => {
    while (i < n && /\s/.test(css[i])) i += 1;
  };

  while (i < n) {
    skipSpace();
    if (i >= n) break;
    if (stopChar && css[i] === stopChar) return { nodes, index: i + 1 };
    if (css[i] === "}") throw new Error("Unexpected } in CSS.");

    if (css[i] === "@") {
      const atStart = i;
      let quote = null;
      let paren = 0;
      while (i < n) {
        const c = css[i];
        if (quote) {
          if (c === "\\") {
            i += 2;
            continue;
          }
          if (c === quote) quote = null;
          i += 1;
          continue;
        }
        if (c === '"' || c === "'") {
          quote = c;
          i += 1;
          continue;
        }
        if (c === "(") {
          paren += 1;
          i += 1;
          continue;
        }
        if (c === ")") {
          paren -= 1;
          i += 1;
          continue;
        }
        if (paren === 0 && (c === "{" || c === ";")) break;
        i += 1;
      }
      const prelude = css.slice(atStart, i).trim();
      const nameMatch = /^@[a-zA-Z-]+/.exec(prelude);
      if (!nameMatch) throw new Error(`Bad at-rule: ${prelude}`);
      const name = nameMatch[0];
      const params = prelude.slice(name.length).trim();
      if (css[i] === ";") {
        i += 1;
        nodes.push({ kind: "at", name, params, nodes: [] });
        continue;
      }
      if (css[i] !== "{") throw new Error(`Expected { after ${prelude}`);
      i += 1;
      const inner = parseList(css, i, "}");
      i = inner.index;
      nodes.push({ kind: "at", name, params, nodes: inner.nodes });
      continue;
    }

    const selStart = i;
    let quote = null;
    let paren = 0;
    while (i < n) {
      const c = css[i];
      if (quote) {
        if (c === "\\") {
          i += 2;
          continue;
        }
        if (c === quote) quote = null;
        i += 1;
        continue;
      }
      if (c === '"' || c === "'") {
        quote = c;
        i += 1;
        continue;
      }
      if (c === "(") {
        paren += 1;
        i += 1;
        continue;
      }
      if (c === ")") {
        paren -= 1;
        i += 1;
        continue;
      }
      if (paren === 0 && c === "{") break;
      i += 1;
    }
    const selector = css.slice(selStart, i).replace(/\s+/g, " ").trim();
    if (!selector) throw new Error("Empty selector.");
    if (css[i] !== "{") throw new Error(`Expected { after selector ${selector}`);
    i += 1;
    const declarations = {};
    while (i < n) {
      skipSpace();
      if (css[i] === "}") {
        i += 1;
        break;
      }
      const propStart = i;
      let q = null;
      let depth = 0;
      while (i < n) {
        const c = css[i];
        if (q) {
          if (c === "\\") {
            i += 2;
            continue;
          }
          if (c === q) q = null;
          i += 1;
          continue;
        }
        if (c === '"' || c === "'") {
          q = c;
          i += 1;
          continue;
        }
        if (c === "(") {
          depth += 1;
          i += 1;
          continue;
        }
        if (c === ")") {
          depth -= 1;
          i += 1;
          continue;
        }
        if (depth === 0 && (c === ";" || c === "}")) break;
        i += 1;
      }
      const raw = css.slice(propStart, i).trim();
      if (css[i] === ";") i += 1;
      if (raw) {
        const colon = raw.indexOf(":");
        if (colon === -1) throw new Error(`Bad declaration: ${raw}`);
        const prop = raw.slice(0, colon).trim();
        const value = raw.slice(colon + 1).trim();
        if (!prop || !value) throw new Error(`Bad declaration: ${raw}`);
        declarations[prop] = value;
      }
      if (css[i] === "}") {
        i += 1;
        break;
      }
      if (i === propStart) throw new Error("CSS parser did not advance.");
    }
    nodes.push({ kind: "rule", selector, declarations });
  }

  if (stopChar) throw new Error(`Unclosed block, expected ${stopChar}.`);
  return { nodes, index: i };
}

export function parseStylesheet(css) {
  const stripped = stripComments(css.charCodeAt(0) === 0xfeff ? css.slice(1) : css);
  return parseList(stripped, 0, null).nodes;
}

export function parseLayers(css) {
  const nodes = parseStylesheet(css);
  const layers = [];
  const bucket = (name) => {
    let layer = layers.find((item) => item.name === name);
    if (!layer) {
      layer = { name, nodes: [] };
      layers.push(layer);
    }
    return layer;
  };
  for (const node of nodes) {
    if (node.kind === "at" && node.name === "@layer") {
      const name = node.params.trim();
      if (!name) throw new Error("@layer is missing a name.");
      bucket(name).nodes.push(...node.nodes);
      continue;
    }
    bucket("base").nodes.push(node);
  }
  return layers;
}

export function layerToCssInJs(nodes) {
  return nodes.map((node) => nodeToCssInJs(node));
}

function nodeToCssInJs(node) {
  if (node.kind === "rule") {
    return { [node.selector]: node.declarations };
  }
  const key = node.params ? `${node.name} ${node.params}` : node.name;
  if (node.name === "@keyframes") {
    const stops = {};
    for (const child of node.nodes) {
      if (child.kind !== "rule") throw new Error(`Unexpected node in ${key}.`);
      stops[child.selector] = child.declarations;
    }
    return { [key]: stops };
  }
  return { [key]: layerToCssInJs(node.nodes) };
}
