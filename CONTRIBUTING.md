# Contributing

Goth UI is an open-source Tailwind CSS v4 plugin and a matching MCP server. The class names and the token names are the public API.

## Setup

Development uses Node.js 24.24.0 or any later release that meets the floor in `SECURITY.md` (`22.24.0`, `24.24.0`, or `26.15.0`).

```bash
npm ci
npm test
npm run docs    # http://127.0.0.1:4173
npm run example # http://127.0.0.1:4174
```

`npm test` builds every package, then runs the contrast tests, the Tailwind compile, and the MCP tests (including a stdio session).

## Layout

- `packages/core` is the plugin. Tokens live in `src/tokens.mjs`. Component CSS lives in `src/css`. The catalog of class names lives in `src/catalog.mjs`. The build writes `dist/` and the JSON the MCP server reads.
- `packages/mcp` is the stdio server. It does not hand-copy tokens. `npm run build -w goth-ui` generates `packages/mcp/src/generated`.
- `apps/docs` is the documentation site. `examples/band` is the band page.

## Adding a component

1. Add the class rules to `packages/core/src/css/components.css`. Components only read CSS variables. Do not branch on `[data-theme]`.
2. Add the name, classes, snippet, and accessibility note to `packages/core/src/catalog.mjs`.
3. Show it in `apps/docs/index.html`.
4. If you introduce a color, add it to the theme tokens and to the contrast pairs in `packages/core/src/lib/contrast.mjs`. Text must clear 4.5:1. Focus rings and control edges must clear 3:1.
5. Run `npm test`.

Blackletter (`UnifrakturMaguntia`) is only for `.hero-title` and `.font-display`. Do not use it on buttons, labels, or paragraphs.

## Themes

A theme is a set of custom properties under `[data-theme="…"]`. Derived themes copy a base and override tokens. `create_theme` will refuse anything that is not a color, a length, a font stack, or one of the other allow-listed tokens. Do not accept raw `url()` from outside this repository.

Grain and the playing-state pulse must be disabled under `prefers-reduced-motion: reduce`.

## Versions

`goth-ui` and `goth-ui-mcp` share one version. Changesets is configured with a fixed group so they bump together:

```bash
npx changeset
```

Do not publish from a laptop without the checks in `docs/RELEASING.md`. This repository does not publish on its own.

## Dependencies

Exact versions only (`save-exact=true`). A new dependency needs a reason in the pull request, and `npm audit --audit-level=low` plus OSV-Scanner must stay clean. The core package has no runtime dependency. The MCP package's direct dependencies are `@modelcontextprotocol/sdk` and `zod`.

## Implementation boundary

Write the CSS and the plugin yourself. Do not copy DaisyUI, or another library's component source, into this repository.
