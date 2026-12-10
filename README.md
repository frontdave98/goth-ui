# Goth UI

Semantic component classes for Tailwind CSS v4, with four gothic themes and an MCP server that knows the class names.

[![MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Goth UI is a plugin, not a React kit. You write HTML, add classes such as `btn`, `card`, and `tour-card`, and switch the whole page with `data-theme`. The themes are not recolors of one layout. Gothic is blood and gilt, band is a photocopied flyer, vintage is an apothecary label, and noir is a case file.

This is an original implementation. It does not include DaisyUI source.

## Themes

Gothic uses blackletter only for the large title. Band, vintage, and noir each bring their own display face, sticker or rule, and texture.

![Gothic theme on the documentation page](docs/media/theme-gothic.png)

![Band theme on the documentation page](docs/media/theme-band.png)

![Vintage theme on the documentation page](docs/media/theme-vintage.png)

![Noir theme on the documentation page](docs/media/theme-noir.png)

The example is a full page for the fictional band Hollow Choir.

![Hollow Choir example](docs/media/example-band.png)

## Install

Node.js must be `^22.24.0`, `^24.24.0`, or `>=26.15.0`. Those floors match the [9 December 2026 Node.js security release](https://nodejs.org/en/blog/vulnerability/december-2026-security-releases).

```bash
npm install goth-ui
```

```css
@import "tailwindcss";
@plugin "goth-ui";
```

```html
<html data-theme="gothic">
  <button class="btn btn-primary">Buy ticket</button>
  <article class="card card-relic">
    <h3 class="card-title">Limited pressing</h3>
    <span class="badge badge-sticker">Sold out</span>
  </article>
</html>
```

`gothic` is the default when `data-theme` is absent. The other values are `band`, `vintage`, and `noir`. A derived theme is a new attribute value that sets the same variables. See `create_theme` below.

Load the Google Fonts listed in each theme (UnifrakturMaguntia, Cinzel, Metal Mania, Oswald, Permanent Marker, IM Fell English, IM Fell DW Pica, Special Elite, Courier Prime, Old Standard TT, Pirata One). They are not bundled. Body text for gothic and band uses a system stack so paragraphs stay readable.

### Behaviors

Navbar, dialog, and tabs work as HTML. `initGoth()` from `goth-ui/behaviors.js` opens dialogs with `showModal()` (focus trap and Escape are native), toggles the navbar, and implements arrow-key tabs.

```html
<script type="module">
  import { initGoth } from "goth-ui/behaviors.js";
  initGoth();
</script>
```

## Components

| Class | What it is |
| --- | --- |
| `btn` | primary, secondary, outline, ghost, `btn-sm`, `btn-lg`, `btn-block` |
| `card` | `card-body`, `card-title`, `card-actions`, `card-relic`, `card-paper` |
| `badge` | `badge-primary`, `badge-secondary`, `badge-outline`, `badge-sticker` |
| `input` / `select` | wrapped in `field` with `label`, `field-hint`, `field-error` |
| `navbar` | brand, menu, burger. `is-open` shows the menu on a narrow screen |
| `alert` | info, success, warning, danger, and `alert-solid` |
| `divider-ornate` | the mark follows the theme |
| `modal` | a native `dialog` |
| `tabs` | ARIA tablist, wired by `initGoth()` |
| `table` | optional `table-zebra`, scroll with `table-wrap` |
| `tracklist` | number, title, duration, `is-playing` |
| `tour-card` | date, venue, city, tickets or sold out |
| `hero` | kicker, display title, subtitle, actions |

Textarea, checkbox, radio, toggle, footer, breadcrumb, pagination, gallery, and a dedicated merch card are not in v0.1.

## Themes and contrast

Every text pair clears **4.5:1**. Focus rings and control borders clear **3:1**. The check is `node --test` and it reads the tokens, not a screenshot.

Blood red on near-black does not clear 3:1, so it is never the only edge of a control. Buttons and solid alerts take their border from `--color-line`.

Grain and the playing-state pulse are removed under `prefers-reduced-motion: reduce`. Static vignette, halftone, and blind shadows stay.

## MCP

`goth-ui-mcp` is the same version as `goth-ui`. The catalog is generated from the plugin, not written twice.

```json
{
  "mcpServers": {
    "goth-ui": {
      "command": "npx",
      "args": ["-y", "goth-ui-mcp@0.1.0"]
    }
  }
}
```

| Tool | Returns |
| --- | --- |
| `list_components` | names, priorities, classes. Optional `category`. |
| `get_component` | snippet, variants, accessibility notes. Optional `theme`. |
| `list_themes` | the four themes and the design-system version. |
| `get_theme_tokens` | tokens, CSS, contrast summary. |
| `create_theme` | derived CSS plus a contrast report. Does not write a file. |
| `scaffold_page` | HTML for `band-landing`, `tour-page`, or `merch-store`. |
| `check_contrast` | ratio, pass or fail, and a suggested foreground. |

Pin the version. The server speaks stdio only.

## Develop

```bash
npm ci
npm test
npm run docs      # http://127.0.0.1:4173
npm run example   # http://127.0.0.1:4174
```

`npm test` builds the plugin, the MCP server, the docs, and the example, then runs the contrast, compile, and stdio tests. CI also runs `npm audit --audit-level=low` and OSV-Scanner, and it refuses a Node binary below the security floor.

See [CONTRIBUTING.md](CONTRIBUTING.md), [DECISIONS.md](DECISIONS.md), and [SECURITY.md](SECURITY.md). The original brief is [docs/PRD.md](docs/PRD.md).

## License

[MIT](LICENSE) © 2026 Dava Rizqi Pradipta (Frontdave).

Theme fonts are used from Google Fonts under the SIL Open Font License and are not part of this package.
