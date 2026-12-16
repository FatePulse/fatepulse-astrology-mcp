import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { API_BASE, PRODUCT, SITE_LINKS, attribution, withUtm } from './config.js';

type ToolReturn = {
  content: Array<{ type: 'text'; text: string }>;
};

function textResult(payload: unknown): ToolReturn {
  return { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }] };
}

export function registerFatepulseCommonTools(server: McpServer): void {
  server.tool(
    'get_fatepulse_policy',
    '返回 FatePulse 占星 MCP 的能力說明、宮制/容許度說明與雲端工具說明。',
    {},
    async () =>
      textResult({
        profile: 'fatepulse-astrology-policy/1',
        product: PRODUCT,
        scope: {
          cloudOnline: ['calculate_western_natal_chart'],
          note: '占星排盤由 FatePulse 雲端工具提供；本倉庫包含 MCP 客戶端與 Skill。',
        },
        western: {
          houseSystems: ['whole-sign', 'equal', 'placidus', 'koch', 'campanus', 'regiomontanus', 'porphyry'],
          defaultHouseSystem: 'whole-sign',
          defaultOrb: 6,
          note: '請始終在結果中說明使用的宮制與容許度；高緯度下部分宮制可能無解。',
        },
        cloud: {
          base: API_BASE,
          note: '雲端工具需要聯網與配額；離線時會返回明確的錯誤提示。',
        },
        links: {
          home: withUtm(SITE_LINKS.home, 'policy'),
          astrologyChart: withUtm(SITE_LINKS.astrologyChart, 'policy'),
          baziChart: withUtm(SITE_LINKS.baziChart, 'policy'),
        },
        attribution: attribution('policy'),
      }),
  );

  server.tool(
    'get_fatepulse_resources',
    '返回 FatePulse 官方占星、八字等頁面鏈接。',
    {},
    async () =>
      textResult({
        links: {
          home: withUtm(SITE_LINKS.home, 'resources'),
          astrologyChart: withUtm(SITE_LINKS.astrologyChart, 'resources'),
          baziChart: withUtm(SITE_LINKS.baziChart, 'resources'),
        },
        attribution: attribution('resources'),
      }),
  );
}
