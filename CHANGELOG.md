# Changelog

## 0.1.0

First public draft of Goth UI.

- Tailwind CSS v4 plugin with semantic classes for button, card, badge, input, select, navbar, alert, ornamental divider, modal, tabs, table, tracklist, tour date, and hero.
- Themes: gothic, band, vintage, and noir. Switching is `data-theme`. Gothic is the default on `:root`.
- Contrast tests for every text pair (4.5:1) and for focus and line colors (3:1). Grain and the playing pulse honor `prefers-reduced-motion`.
- MCP server (`goth-ui-mcp`) with `list_components`, `get_component`, `list_themes`, `get_theme_tokens`, `create_theme`, `scaffold_page`, and `check_contrast`. The catalog is generated from `packages/core`.
- Documentation site with a live theme switcher, and a full example page for the fictional band Hollow Choir.
