# DemoApp

`DemoApp` 是展示 `ChartComponents` 的 React/TypeScript 系統監控儀表板。

## Startup

先啟動後端：

```bash
node ../server.js
```

再啟動前端：

```bash
npm start
```

從 root workspace 執行也可以：

```bash
npm start
```

## API Base URL

開發模式會透過 Vite proxy 將 `/api` 轉到：

```text
http://localhost:3001
```

如需指定 API 位址，可設定：

```bash
VITE_API_BASE_URL=http://localhost:3001
```

## Dashboard

畫面包含：

- CPU、Memory、Disk 即時摘要
- 三個 Gauge 圖
- 最近使用率趨勢折線圖
- 資源比較柱狀圖
- 情境切換：normal、warning、critical
- Loading 與 API error 狀態

## Commands

```bash
npm test -- DemoApp/src/App.test.tsx
npm run typecheck --workspace DemoApp
npm run build --workspace DemoApp
```
