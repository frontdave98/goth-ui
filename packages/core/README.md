# goth-ui

Semantic component classes for Tailwind CSS v4. Four themes — gothic, band, vintage, noir — switched with `data-theme`.

```css
@import "tailwindcss";
@plugin "goth-ui";
```

```html
<html data-theme="gothic">
  <button class="btn btn-primary">Buy ticket</button>
</html>
```

Tailwind CSS v4 is the peer dependency (`^4`). There is no runtime dependency. Fonts are not bundled; the documentation lists the Google Fonts families each theme expects.

`goth-ui/behaviors.js` exports `initGoth()` for the responsive navbar, native dialog, and ARIA tabs. The classes render without it.

`goth-ui/theme.css` is the same sheet, if you prefer `@import "goth-ui/theme.css"` over the plugin.

The matching MCP server is `goth-ui-mcp`, released at the same version. See the repository README for the full class list and the theme specimens.
