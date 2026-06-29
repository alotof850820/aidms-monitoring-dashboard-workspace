# ChartComponents

`ChartComponents` 是本專案的本地 npm package，提供三個可重用的 React/TypeScript 圖表元件。

## Components

- `LineChart`：適合時間序列資料。
- `BarChart`：適合分類比較資料。
- `GaugeChart`：適合單一百分比或 bounded metric。

## Example

```tsx
import { GaugeChart, LineChart, BarChart } from 'chart-components';

<GaugeChart
  data={{
    title: 'CPU',
    value: 72,
    min: 0,
    max: 100,
    unit: '%'
  }}
/>;
```

## Validation Rules

- `LineChart` 需要至少一組 series，且每組至少兩個 data points。
- `BarChart` 需要 categories 和 values，且長度必須一致。
- `GaugeChart` 需要 finite number 的 `value`、`min`、`max`，且 `min < max`。
- 所有元件遇到不合法資料時會顯示錯誤提示。

## Commands

```bash
npm run typecheck --workspace ChartComponents
npm run build --workspace ChartComponents
```
