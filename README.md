# AIDMS System Monitoring Dashboard

這是一份依 `frontend_interview.pdf` 製作的前端實作題專案，包含：

- React/TypeScript 系統監控儀表板
- Node.js 後端 API
- 可重用圖表元件庫 `ChartComponents`
- 三組測試資料情境：`normal`、`warning`、`critical`

## 專案結構

```text
.
├── ChartComponents/
│   ├── src/
│   │   ├── LineChart.tsx
│   │   ├── BarChart.tsx
│   │   ├── GaugeChart.tsx
│   │   ├── types.ts
│   │   └── validation.ts
│   └── package.json
├── DemoApp/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── api.ts
│   │   └── types.ts
│   └── package.json
├── server/
│   └── metricsData.js
├── server.js
├── spec.json
└── package.json
```

## 安裝

```bash
npm install
```

## 啟動後端

```bash
node server.js
```

預設 API 位址：

```text
http://localhost:3001
```

可檢查：

```text
http://localhost:3001/api/health
http://localhost:3001/api/metrics
http://localhost:3001/api/scenarios
http://localhost:3001/api/scenarios/critical
```

## 啟動前端

另開一個 terminal：

```bash
npm start
```

前端預設位址：

```text
http://127.0.0.1:5173
```

也可以一次啟動前後端：

```bash
npm run dev
```

## 測試與驗證

```bash
npm test
npm run typecheck
npm run build
```

手動驗證項目：

- 使用瀏覽器開啟前端，確認頁面載入時間小於 2 秒。
- 切換 `normal`、`warning`、`critical` 三組情境。
- 確認 CPU、Memory、Disk Gauge 正確顯示百分比。
- 確認折線圖與柱狀圖正確渲染。
- 調整瀏覽器寬度，確認 desktop、tablet、mobile 版面都可讀。
- 停止後端或修改 API 位址，確認前端會顯示錯誤狀態。

## API

| Method | Path | 說明 |
| --- | --- | --- |
| GET | `/api/health` | 後端健康檢查 |
| GET | `/api/metrics` | 預設監控情境資料 |
| GET | `/api/scenarios` | 測試情境清單 |
| GET | `/api/scenarios/:id` | 指定情境資料 |

## ChartComponents

`ChartComponents` 封裝三個圖表元件：

- `LineChart(data: ChartData)`：折線圖
- `BarChart(data: ChartData)`：柱狀圖
- `GaugeChart(data: ChartData)`：儀表圖

每個元件都會先驗證資料格式。如果資料不正確，元件會顯示錯誤提示，而不是讓畫面崩潰。

## 技術選型

- React 18
- TypeScript
- Vite
- Node.js + Express
- @mui/material
- @mui/x-charts
- Vitest
- React Testing Library
