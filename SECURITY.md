# Security policy

## Supported versions

| Version | Supported |
| --- | --- |
| 0.1.x | Yes |

## Reporting a vulnerability

Please report privately through [GitHub Security Advisories](https://github.com/frontdave98/goth-ui/security/advisories/new).

Do not open a public issue for a vulnerability. Include the package (`goth-ui` or `goth-ui-mcp`), the version, and a way to reproduce the problem. We will acknowledge the report and coordinate a fix before any public disclosure.

## What this project promises

Dependencies are pinned exactly, the lockfile is committed, and CI fails on `npm audit --audit-level=low` or any OSV-Scanner finding. That is a point-in-time gate, not a claim that a version stays free of advisories forever.

Node.js must be `^22.24.0`, `^24.24.0`, or `>=26.15.0`. Those floors match the [9 December 2026 security release](https://nodejs.org/en/blog/vulnerability/december-2026-security-releases) (builds 22.24.0, 24.24.0, and 26.15.0). The November 2026 release (22.23.5 / 24.22.3 / 26.13.1) is older than this floor. `.npmrc` sets `engine-strict=true`, and CI rejects a Node binary below the floor.

The MCP server is read-only. Its tools return text. They do not write files, spawn shells, or fetch URLs. `create_theme` only emits CSS for an allow-listed set of tokens, and it rejects values that could break out of a declaration.

## Scope

Goth UI does not ship application secrets. Fonts are loaded by documentation and examples from Google Fonts. They are not bundled in `goth-ui`.
