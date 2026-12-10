# Releasing

v0.1 is not published. When a release is intentional, do it from GitHub Actions, not from a laptop, and only after the checks below. This repository does not contain a publish workflow on purpose.

1. Read the Node.js security blog and `https://nodejs.org/dist/index.json`. If the patched floors moved, update `engines`, `scripts/check-node.mjs`, and CI before tagging.
2. Run `npm audit --audit-level=low` and OSV-Scanner against the lockfile. Record the date, the tool versions, and the result in the changelog. A new advisory means no release until the pin moves.
3. Run `npm test` and `node scripts/check-licenses.mjs` on a Node build that meets the floor.
4. Bump `goth-ui` and `goth-ui-mcp` together (`npx changeset`, then `npx changeset version`). The fixed group in `.changeset/config.json` keeps the numbers equal.
5. Produce an SBOM (`osv-scanner scan source -L package-lock.json --format cyclonedx-1-6` is enough) and attach it to the GitHub release.
6. Publish with provenance from GitHub Actions (`npm publish --provenance`) using trusted publishing, not a long-lived token. The npm account needs 2FA.
7. Tag the MCP package at the same version. Document the pinned `npx` line:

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

Pin the version. Do not tell people to float on `@latest`.
