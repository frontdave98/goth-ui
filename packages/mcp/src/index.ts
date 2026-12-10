import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createMcpServer } from "./server.js";

export { createMcpServer } from "./server.js";
export {
  catalogVersion,
  checkContrast,
  createTheme,
  getComponent,
  getThemeTokens,
  listComponents,
  listThemes,
  scaffoldPage,
  ToolError,
} from "./tools.js";

export async function startServer(): Promise<void> {
  const server = createMcpServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
