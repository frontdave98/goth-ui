export function isHex(value: string): boolean;

export function contrastRatio(foreground: string, background: string): number;

export function requiredRatio(size?: "normal" | "large" | "ui"): number;

export function evaluatePair(
  foreground: string,
  background: string,
  size?: "normal" | "large" | "ui",
): {
  foreground: string;
  background: string;
  size: string;
  ratio: number;
  required: number;
  pass: boolean;
  suggestion: { hex: string; ratio: number } | null;
};

export function evaluateTheme(colors: Record<string, string>): {
  pass: boolean;
  pairs: Array<{
    role: string;
    fgToken: string;
    bgToken: string;
    foreground: string;
    background: string;
    size: string;
    ratio: number;
    required: number;
    pass: boolean;
    suggestion: { hex: string; ratio: number } | null;
  }>;
};
