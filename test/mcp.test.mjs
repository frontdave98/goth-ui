import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import {
  checkContrast,
  createTheme,
  getComponent,
  getThemeTokens,
  listComponents,
  listThemes,
  scaffoldPage,
  ToolError,
} from "../packages/mcp/dist/tools.js";

const root = join(import.meta.dirname, "..");
const TOOLS = [
  "list_components",
  "get_component",
  "list_themes",
  "get_theme_tokens",
  "create_theme",
  "scaffold_page",
  "check_contrast",
];

test("core and mcp versions match the generated catalog", () => {
  const core = JSON.parse(readFileSync(join(root, "packages/core/package.json"), "utf8"));
  const mcp = JSON.parse(readFileSync(join(root, "packages/mcp/package.json"), "utf8"));
  const catalog = JSON.parse(readFileSync(join(root, "packages/mcp/src/generated/catalog.json"), "utf8"));
  assert.equal(core.version, "0.1.0");
  assert.equal(mcp.version, core.version);
  assert.equal(catalog.version, core.version);
  assert.equal(listThemes().version, core.version);
});

test("list_components filters by category and rejects an unknown one", () => {
  const all = listComponents();
  assert.ok(all.components.some((item) => item.name === "button"));
  assert.ok(all.components.some((item) => item.name === "tracklist"));
  const signature = listComponents({ category: "signature" });
  assert.deepEqual(
    signature.components.map((item) => item.name).sort(),
    ["hero", "tour-card", "tracklist"],
  );
  assert.throws(() => listComponents({ category: "nope" }), ToolError);
});

test("get_component returns theme-wrapped markup and refuses unknown names", () => {
  const button = getComponent({ name: "button", theme: "gothic" });
  assert.match(button.snippet, /data-theme="gothic"/);
  assert.match(button.snippet, /btn-primary/);
  assert.ok(button.classes.includes("btn-outline"));
  assert.throws(() => getComponent({ name: "dropdown" }), ToolError);
});

test("get_theme_tokens returns passing contrast and CSS variables", () => {
  const gothic = getThemeTokens({ theme: "gothic" });
  assert.equal(gothic.contrast.pass, true);
  assert.equal(gothic.tokens["--color-base-100"], "#0B0709");
  assert.match(gothic.css, /\[data-theme="gothic"\]/);
  assert.throws(() => getThemeTokens({ theme: "pastel" }), ToolError);
});

test("create_theme blocks CSS injection and reports contrast", () => {
  const derived = createTheme({
    name: "gothic-violet",
    base: "gothic",
    overrides: { primary: "#5B2A86", "primary-content": "#F5EDE0" },
  });
  assert.match(derived.css, /#5B2A86/i);
  assert.match(derived.css, /data-theme="gothic-violet"/);
  assert.equal(typeof derived.pass, "boolean");
  assert.ok(derived.pairs.length > 0);

  assert.throws(
    () => createTheme({ name: "gothic", base: "gothic", overrides: {} }),
    /built-in theme/,
  );
  assert.throws(
    () =>
      createTheme({
        name: "evil",
        base: "gothic",
        overrides: { primary: "#fff; } body { background: url(https://evil.example)" },
      }),
    ToolError,
  );
  assert.throws(
    () => createTheme({ name: "Bad Name", base: "band", overrides: {} }),
    ToolError,
  );
});

test("scaffold_page escapes content and uses real classes", () => {
  const page = scaffoldPage({
    template: "band-landing",
    theme: "band",
    content: { bandName: `<script>alert("x")</script>`, city: "Jakarta" },
  });
  assert.equal(page.css.includes('@plugin "goth-ui"'), true);
  assert.match(page.html, /data-theme="band"/);
  assert.match(page.html, /class="tracklist"/);
  assert.match(page.html, /class="tour-card"/);
  assert.doesNotMatch(page.html, /<script>alert/);
  assert.match(page.html, /&lt;script&gt;/);

  const tour = scaffoldPage({ template: "tour-page", theme: "noir" });
  assert.match(tour.html, /class="table"/);
  const merch = scaffoldPage({ template: "merch-store", theme: "vintage" });
  assert.match(merch.html, /card-relic/);
});

test("check_contrast grades pairs and suggests a fix", () => {
  const pass = checkContrast({ foreground: "#F2F2F2", background: "#0A0A0A" });
  assert.equal(pass.pass, true);
  assert.ok(pass.ratio > 17);
  const fail = checkContrast({ foreground: "#8E1B2B", background: "#0B0709" });
  assert.equal(fail.pass, false);
  assert.ok(fail.suggestion);
  assert.equal(
    checkContrast({ foreground: fail.suggestion.hex, background: "#0B0709" }).pass,
    true,
  );
  const large = checkContrast({ foreground: "#8E1B2B", background: "#0B0709", size: "ui" });
  assert.equal(large.required, 3);
  assert.throws(() => checkContrast({ foreground: "red", background: "#000000" }), ToolError);
});

test("stdio server lists tools and returns theme data", { timeout: 20000 }, async () => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [join(root, "packages/mcp/bin/goth-ui-mcp.js")],
    stderr: "pipe",
    cwd: root,
  });
  const client = new Client({ name: "goth-ui-test", version: "0.0.0" });
  await client.connect(transport);
  try {
    const listed = await client.listTools();
    assert.deepEqual(
      listed.tools.map((tool) => tool.name).sort(),
      [...TOOLS].sort(),
    );
    const themes = await client.callTool({ name: "list_themes", arguments: {} });
    const body = JSON.parse(themes.content[0].text);
    assert.equal(body.version, "0.1.0");
    assert.equal(body.themes.length, 4);
    const component = await client.callTool({
      name: "get_component",
      arguments: { name: "tour-card", theme: "band" },
    });
    const card = JSON.parse(component.content[0].text);
    assert.match(card.snippet, /tour-card/);
    assert.match(card.snippet, /data-theme="band"/);
  } finally {
    await client.close();
  }
});
