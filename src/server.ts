import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { PRODUCT } from './config.js';
import { registerAstrologyTools } from './register.js';
import { registerFatepulseCommonTools } from './common.js';

export const server = new McpServer({
  name: `${PRODUCT.name} (Western Astrology)`,
  version: PRODUCT.version,
});

registerAstrologyTools(server);
registerFatepulseCommonTools(server);
