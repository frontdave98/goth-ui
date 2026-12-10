import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  checkContrast,
  createTheme,
  getComponent,
  getThemeTokens,
  listComponents,
  listThemes,
  scaffoldPage,
  ToolError,
  catalogVersion,
} from "./tools.js";

const readOnly = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

const themeId = z.enum(["gothic", "band", "vintage", "noir"]);

function text(data: unknown) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }],
  };
}

function adapt<T>(fn: (args: T) => unknown) {
  return async (args: T) => {
    try {
      return text(fn(args));
    } catch (error) {
      if (error instanceof ToolError) {
        return { isError: true as const, content: [{ type: "text" as const, text: error.message }] };
      }
      throw error;
    }
  };
}

export function createMcpServer(): McpServer {
  const server = new McpServer(
    { name: "goth-ui", version: catalogVersion() },
    {
      instructions:
        "Goth UI is a Tailwind CSS v4 component-class plugin. Use these tools for class names, theme tokens, derived themes, page scaffolds, and contrast checks. Do not invent class names. The server only returns text; it does not write files or run a shell.",
    },
  );

  server.registerTool(
    "list_components",
    {
      title: "List components",
      description: "List Goth UI components. Optional category: core, form, navigation, feedback, ornament, overlay, signature.",
      inputSchema: { category: z.string().optional() },
      annotations: readOnly,
    },
    adapt(listComponents),
  );

  server.registerTool(
    "get_component",
    {
      title: "Get component",
      description: "Return variants, class names, an HTML snippet, and accessibility notes for one component. Optional theme wraps the snippet in data-theme.",
      inputSchema: {
        name: z.string(),
        theme: themeId.optional(),
      },
      annotations: readOnly,
    },
    adapt(getComponent),
  );

  server.registerTool(
    "list_themes",
    {
      title: "List themes",
      description: "List the four Goth UI themes and the design-system version.",
      inputSchema: {},
      annotations: readOnly,
    },
    adapt(() => listThemes()),
  );

  server.registerTool(
    "get_theme_tokens",
    {
      title: "Get theme tokens",
      description: "Return every token for a theme as JSON and as a CSS data-theme block, plus a contrast summary.",
      inputSchema: { theme: themeId },
      annotations: readOnly,
    },
    adapt(getThemeTokens),
  );

  server.registerTool(
    "create_theme",
    {
      title: "Create theme",
      description:
        "Build a derived theme from a base theme and safe token overrides. Returns CSS and a WCAG contrast report. Does not write files. Rejects URLs, clip-paths, and any value that could break out of a declaration.",
      inputSchema: {
        name: z.string(),
        base: themeId,
        overrides: z.record(z.string(), z.string()).optional(),
      },
      annotations: readOnly,
    },
    adapt(createTheme),
  );

  server.registerTool(
    "scaffold_page",
    {
      title: "Scaffold page",
      description:
        "Return a full HTML page using Goth UI classes for band-landing, tour-page, or merch-store, plus the Tailwind CSS entry file.",
      inputSchema: {
        template: z.enum(["band-landing", "tour-page", "merch-store"]),
        theme: themeId,
        content: z
          .object({
            bandName: z.string().max(80).optional(),
            album: z.string().max(80).optional(),
            blurb: z.string().max(400).optional(),
            city: z.string().max(80).optional(),
          })
          .optional(),
      },
      annotations: readOnly,
    },
    adapt(scaffoldPage),
  );

  server.registerTool(
    "check_contrast",
    {
      title: "Check contrast",
      description:
        "Compute the WCAG contrast ratio for two 6-digit hex colors. size is normal (4.5:1), large (3:1), or ui (3:1). Returns pass or fail and a suggested foreground when it fails.",
      inputSchema: {
        foreground: z.string(),
        background: z.string(),
        size: z.enum(["normal", "large", "ui"]).optional(),
      },
      annotations: readOnly,
    },
    adapt(checkContrast),
  );

  return server;
}
