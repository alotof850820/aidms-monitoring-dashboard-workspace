import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { LineChart as MuiLineChart } from '@mui/x-charts/LineChart';
import type { ChartComponentProps } from './types';
import { validateLineChartData } from './validation';
import { ChartError } from './ChartError';

export function LineChart({ data, height = 280 }: ChartComponentProps) {
  const validation = validateLineChartData(data);

  if (!validation.valid) {
    return <ChartError message={validation.message} height={height} />;
  }

  const validSeries = data.series ?? [];
  const firstSeries = validSeries[0];
  const xLabels = firstSeries?.data.map((point) => String(point.x)) ?? [];
  const series = validSeries.map((item) => ({
    id: item.id,
    label: item.label,
    data: item.data.map((point) => point.y)
  }));

  return (
    <Box sx={{ width: '100%' }}>
      {data.title ? (
        <Typography component="h3" variant="subtitle1" sx={{ mb: 1, fontWeight: 700 }}>
          {data.title}
        </Typography>
      ) : null}
      <MuiLineChart
        height={height}
        margin={{ left: 48, right: 20, top: 24, bottom: 36 }}
        series={series}
        xAxis={[{ scaleType: 'point', data: xLabels }]}
        yAxis={[{ min: 0, max: 100 }]}
      />
    </Box>
  );
}
