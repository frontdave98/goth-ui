# Decisions

The product requirements were written under the working name Requiem UI. The shipped name is **Goth UI**. The original brief is in `docs/PRD.md`. These are the choices made while implementing v0.1.

## Name and packages

- Packages are unscoped: `goth-ui` and `goth-ui-mcp`.
- Both names returned 404 from the npm registry when this version was built (9 December 2026). Nothing was published.

## Node.js

- Engines are `^22.24.0 || ^24.24.0 || >=26.15.0`.
- `nodejs.org/dist/index.json` lists 22.24.0, 24.24.0, and 26.15.0 as the current security releases, dated 2026-12-07 in the index and announced on 9 December 2026: https://nodejs.org/en/blog/vulnerability/december-2026-security-releases
- The November 2026 security release (announced 11 November 2026) shipped 22.23.5, 24.22.3, and 26.13.1. That floor is superseded.
- The October 2026 floor (22.23.4 / 24.22.1 / 26.12.1) is also superseded.
- Local development and the primary CI job use the 24.x LTS line, currently 24.24.0 (Krypton). CI also runs 22 and 26 with `check-latest: true`.

## Dependencies

Checked 9 December 2026. `npm audit --audit-level=low` reported 0 vulnerabilities. OSV-Scanner 2.7.1 reported no issues for the lockfile.

| Package | Pinned | Role |
| --- | --- | --- |
| tailwindcss | 4.3.5 | peer of `goth-ui` (`^4.0.0`); tested version pinned |
| @tailwindcss/cli | 4.3.5 | builds the docs site, the example, and the compile test |
| @modelcontextprotocol/sdk | 1.32.2 | MCP server. Advisories through CVE-2026-111771 are fixed in 1.32.0 and earlier; 1.32.2 is newer. |
| zod | 4.6.7 | MCP input schemas. GHSA-mrhx-c7xc-m3w5 is fixed in 4.6.6. |
| typescript | 7.0.2 | typecheck and compile the MCP package |
| @types/node | 24.19.4 | types for the Node 24 line |
| @changesets/cli | 3.1.0 | versioning. `goth-ui` and `goth-ui-mcp` are a fixed group. |

The SDK's own tree (express, hono, jose, ajv, and the rest) is in the lockfile and was included in both audits. Direct dependencies of the MCP package are still only the SDK and zod.

OSV queries for the exact versions of `tailwindcss@4.3.5`, `@modelcontextprotocol/sdk@1.32.2`, and `zod@4.6.7` returned no current advisories at build time. That is not a permanent claim.

## Tooling that was left out

- The docs site is static HTML compiled with the Tailwind CLI, not Astro. Astro would add a large dependency tree for a page that does not need a framework.
- Lint is `tsc --noEmit` plus `node --check`. ESLint was skipped for the same reason.
- npm workspaces, one `package-lock.json`.
- GitHub Actions are pinned to commit SHAs: `actions/checkout` v4.4.0 (`11d5960a326750d5838078e36cf38b85af677262`) and `actions/setup-node` v7.2.0 (`8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`). OSV-Scanner 2.7.1 is downloaded in CI and checked against `fb7dab19a8bd9bbe5c3189f09d4b7ee1820c9553a23bac202648a56efd2f6ee8`.

## Plugin shape

Users write:

```css
@import "tailwindcss";
@plugin "goth-ui";
```

`theme.css` is also exported for `@import "goth-ui/theme.css"`. The plugin reads that file and registers it with Tailwind's `addBase`. Tailwind v4 implements `addComponents` as `addUtilities`, and that API rejects `@media`. Putting the sheet in the base layer keeps responsive rules next to the components they override. Utilities the user adds still win, because they are in a later layer.

There is no runtime dependency. `tailwindcss` is a peer (`^4.0.0`). The tested version is pinned as a dev dependency.

Component classes do not mention `[data-theme]`. Theme differences are custom properties: color, type, radius, clip, shadow, grain, and the divider mask.

## Color adjustments

The brief's hex values were a starting point. Two were changed so the automated test could pass:

- Vintage `--color-line` is `#7B5D32` instead of the decorative rule `#8A6A3B`. The original rule is 3.92:1 on the paper ground and only 3.35:1 on `--color-base-200`. The darker line clears 3:1 on both. `--color-rule` still holds `#8A6A3B` and is marked decorative, not for text.
- Blood red `#8E1B2B` on `#0B0709` is 2.23:1, and noir spot red `#B3121F` on `#0A0A0A` is 2.85:1. Those fills are not the control edge. Buttons, badges, and solid alerts take their border from `--color-line`, which clears 3:1.

Every other text pair from the brief is unchanged, and the contrast function matches the published ratios (for example `#E8DFD0` on `#0B0709` is 15.16:1).

## Type and motion

- Gothic body text is a system serif stack (Georgia). Cinzel is for headings. UnifrakturMaguntia is only the display face. Pirata One is the display fallback.
- Band body text is a system sans. Metal Mania is display, Oswald is headings, Permanent Marker is the sticker badge.
- Vintage is IM Fell English, with IM Fell DW Pica on stickers.
- Noir is Special Elite and Courier Prime, with Old Standard TT as the companion face.
- Fonts are loaded from Google Fonts by the docs site, the example, and MCP scaffolds. They are not files in `goth-ui`. The families used here returned HTTP 200 from the Google Fonts CSS API. They are published under the SIL Open Font License.
- Under `prefers-reduced-motion: reduce`, the grain overlay and the playing-state pulse are removed. Static vignette, halftone, and venetian-blind gradients stay. They do not animate.

## MCP

- Transport is stdio only. There is no HTTP server in v0.1.
- `create_theme` returns CSS and a contrast report. It does not write a file. Overrides are limited to colors (6-digit hex), font stacks, lengths, border style, grain opacity, sticker angle, and `motion-flicker: none`.
- `scaffold_page` HTML-escapes every content field.
- `list_themes` includes the design-system version so a client can see which catalog it loaded.

## Deferred

Textarea, checkbox, radio, toggle, footer, breadcrumb, pagination, gallery, and merch card (the P2 list). Also deferred: npm publish, provenance, SBOM attachment, a remote MCP transport, a Figma kit, and a CLI. The release steps are written down in `docs/RELEASING.md` and are not automated.
