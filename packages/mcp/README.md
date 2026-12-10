# goth-ui-mcp

Stdio MCP server for [Goth UI](https://github.com/frontdave98/goth-ui). It lists components, themes, and tokens, checks contrast, and returns HTML scaffolds. It does not write files or run a shell.

Pin the version:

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

From a checkout:

```bash
node packages/mcp/bin/goth-ui-mcp.js
```

Tools: `list_components`, `get_component`, `list_themes`, `get_theme_tokens`, `create_theme`, `scaffold_page`, `check_contrast`.

The catalog is generated from `goth-ui` at build time. This package's direct dependencies are `@modelcontextprotocol/sdk` and `zod`. The version matches `goth-ui`.
