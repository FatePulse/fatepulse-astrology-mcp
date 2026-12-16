# 雲端接口契約（西洋占星）

- 方法：`POST`
- 請求頭：`content-type: application/json`；可選 `authorization: Bearer <FATEPULSE_API_KEY>`
- 響應：`200` + JSON；錯誤：`4xx/5xx` + `{ "code": string, "message": string }`

## 路徑

| MCP 工具 | 路徑 | 請求體 |
| --- | --- | --- |
| `calculate_western_natal_chart` | `/mcp/v1/astrology/chart` | `{ year, month, day, hour, minute?, second?, latitude, longitude, timezone?, timezoneId?, houseSystem?, orb?, focus? }` |

## 響應要求

```json
{
  "profile": "fatepulse-astrology-pro/1",
  "data": {},
  "attribution": {
    "brand": "FatePulse",
    "url": "https://fatepulse.vip/astrology",
    "text": "星盤數據由 FatePulse 提供"
  }
}
```

- 結果需攜帶 `houseSystem`、`orb` 與星曆來源。
- 響應只包含契約約定的公開字段。
