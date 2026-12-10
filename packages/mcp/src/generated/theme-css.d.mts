export const COLOR_KEYS: readonly string[];

export function renderThemeBlock(
  id: string,
  tokens: Record<string, string>,
  options?: { includeRoot?: boolean },
): string;
