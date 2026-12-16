import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { API_BASE, attribution } from './config.js';
import { callFatepulseRemote, FatepulseRemoteError } from './remote/client.js';

type ToolReturn = {
  content: Array<{ type: 'text'; text: string }>;
  isError?: boolean;
};

function textResult(payload: unknown, isError = false): ToolReturn {
  return {
    content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
    ...(isError ? { isError: true } : {}),
  };
}

export function registerAstrologyTools(server: McpServer): void {
  server.tool(
    'calculate_western_natal_chart',
    '雲端專業西洋占星本命盤：行星位置、宮位、相位與格局分析。需要聯網並可能消耗配額。',
    {
      year: z.number().int().min(1900).max(2100),
      month: z.number().int().min(1).max(12),
      day: z.number().int().min(1).max(31),
      hour: z.number().int().min(0).max(23),
      minute: z.number().int().min(0).max(59).optional(),
      second: z.number().int().min(0).max(59).optional(),
      latitude: z.number().min(-90).max(90).describe('出生地緯度（北緯爲正）'),
      longitude: z.number().min(-180).max(180).describe('出生地經度（東經爲正）'),
      timezone: z.number().min(-14).max(14).optional().describe('UTC 時區小時數'),
      timezoneId: z.string().optional().describe('IANA 時區，如 Asia/Shanghai'),
      houseSystem: z
        .enum(['whole-sign', 'equal', 'placidus', 'koch', 'campanus', 'regiomontanus', 'porphyry'])
        .optional()
        .describe('宮制，默認 whole-sign'),
      orb: z.number().min(0).max(12).optional().describe('相位容許度（度），默認 6'),
      focus: z.string().optional().describe('可選關注主題'),
    },
    async (args) => {
      try {
        return textResult(await callFatepulseRemote('/mcp/v1/astrology/chart', args));
      } catch (error) {
        const code = error instanceof FatepulseRemoteError ? error.code : 'REMOTE_ERROR';
        return textResult(
          {
            error: {
              code,
              message: error instanceof Error ? error.message : String(error),
              serviceUrl: 'https://fatepulse.vip',
              remoteBase: API_BASE,
            },
            attribution: attribution('western_chart'),
          },
          true,
        );
      }
    },
  );
}
