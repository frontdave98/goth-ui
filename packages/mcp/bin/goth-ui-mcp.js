#!/usr/bin/env node
import { startServer } from "../dist/index.js";

startServer().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`goth-ui-mcp: ${message}\n`);
  process.exit(1);
});
