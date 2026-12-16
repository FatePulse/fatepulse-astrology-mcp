# @fatepulse/astrology-mcp

[![npm](https://img.shields.io/npm/v/@fatepulse/astrology-mcp?color=orange)](https://www.npmjs.com/package/@fatepulse/astrology-mcp)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![mcp](https://img.shields.io/badge/MCP-stdio-6b4fbb)](https://modelcontextprotocol.io)

Western astrology natal chart MCP server for Claude, Cursor, Codex and other MCP clients.

Returns planets, houses, aspects and chart patterns with 7 house systems and configurable aspect orbs. Ephemeris and house calculations run on the FatePulse cloud engine. Anonymous calls return a free preview; set `FATEPULSE_API_KEY` to unlock the full planets, houses, aspects and patterns.

## Install

```bash
npx -y @fatepulse/astrology-mcp
```

**Claude Desktop / Cursor / Cline**:

```json
{
  "mcpServers": {
    "fatepulse-astrology": {
      "command": "npx",
      "args": ["-y", "@fatepulse/astrology-mcp"]
    }
  }
}
```

**Claude Code**:

```bash
claude mcp add --transport stdio fatepulse-astrology -- npx -y @fatepulse/astrology-mcp
```

**Codex**:

```toml
[mcp_servers.fatepulse_astrology]
command = "npx"
args = ["-y", "@fatepulse/astrology-mcp"]
```

For all tools in one server, use [`fatepulse-mcp`](https://github.com/fatepulse/fatepulse-mcp).

## Example

```txt
User: Natal chart for 2024-04-09 02:00, Taipei (25.033N, 121.5654E, Asia/Taipei), whole-sign houses.
```

Response structure:

- `planets` / `houses` / `cusps` / `aspects` / `patterns`
- `shape` and chart summary
- `metadata` with house system and timezone resolution

## Tools

| Tool | Description |
| --- | --- |
| `calculate_western_natal_chart` | Planets, houses, aspects and patterns |
| `get_fatepulse_policy` | Capability boundaries, house systems and orb policy |
| `get_fatepulse_resources` | Official page links |

`houseSystem`: `whole-sign` (default), `equal`, `placidus`, `koch`, `campanus`, `regiomontanus`, `porphyry`

`orb`: default 6°, evaluated against backend orb profiles.

## Environment

```bash
export FATEPULSE_API_BASE="https://fatepulse.vip/api"
export FATEPULSE_API_KEY="optional-token"
```

Without `FATEPULSE_API_KEY`, the cloud tool returns a free preview (`preview: true`, plus `locked` fields and upgrade URL). Full AI interpretations are available at [fatepulse.vip](https://fatepulse.vip?utm_source=github&utm_medium=referral&utm_campaign=astrology_mcp_readme).

## Agent Skill

```txt
skills/fatepulse-astrology/SKILL.md
```

Copy to `.claude/skills/` or upload to Claude Skills.

## Methodology

House systems, orbs and high-latitude behavior are documented in [`docs/western-house-systems.md`](docs/western-house-systems.md).

## Development

```bash
npm install
npm run build
npm test
```

API contract: [`docs/API-CONTRACT.md`](docs/API-CONTRACT.md)

## Related

- Online chart: [FatePulse Western Astrology](https://fatepulse.vip/astrology?utm_source=github&utm_medium=referral&utm_campaign=astrology_mcp_readme)
- Synastry: [FatePulse Astrology Synastry](https://fatepulse.vip/astrology-synastry?utm_source=github&utm_medium=referral&utm_campaign=astrology_mcp_readme)
- Website: [fatepulse.vip](https://fatepulse.vip?utm_source=github&utm_medium=referral&utm_campaign=astrology_mcp_readme)

## 中文說明

**讓 AI Agent 直接排西洋本命盤。**

返回行星位置、宮位、相位與格局分析，支援 7 種宮制與相位容許度設置，由 FatePulse 雲端星曆引擎計算；匿名調用返回免費預覽，配置 `FATEPULSE_API_KEY` 解鎖完整行星、宮位、相位與格局數據。本倉庫包含 MCP 客戶端、Skill 與口徑文檔。

```bash
npx -y @fatepulse/astrology-mcp
```

```json
{
  "mcpServers": {
    "fatepulse-astrology": {
      "command": "npx",
      "args": ["-y", "@fatepulse/astrology-mcp"]
    }
  }
}
```

環境變數：

```bash
export FATEPULSE_API_BASE="https://fatepulse.vip/api"
export FATEPULSE_API_KEY="optional-token"
```

## License

MIT © FatePulse
