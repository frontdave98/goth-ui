const [major, minor, patch] = process.versions.node.split(".").map((part) => Number(part));

function supported(maj, min, pat) {
  if (maj === 22) return min > 24 || (min === 24 && pat >= 0);
  if (maj === 24) return min > 24 || (min === 24 && pat >= 0);
  if (maj > 26) return true;
  if (maj === 26) return min > 15 || (min === 15 && pat >= 0);
  return false;
}

if (!supported(major, minor, patch)) {
  process.stderr.write(
    `Node ${process.versions.node} is below the Goth UI floor (22.24.0, 24.24.0, or 26.15.0). ` +
      `Those floors match the 9 December 2026 Node.js security release.\n`,
  );
  process.exit(1);
}

process.stdout.write(`Node ${process.versions.node} meets the security floor.\n`);
