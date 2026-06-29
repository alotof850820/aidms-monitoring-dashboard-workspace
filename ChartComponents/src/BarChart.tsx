import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { BarChart as MuiBarChart } from '@mui/x-charts/BarChart';
import type { ChartComponentProps } from './types';
import { validateBarChartData } from './validation';
import { ChartError } from './ChartError';

export function BarChart({ data, height = 280 }: ChartComponentProps) {
  const validation = validateBarChartData(data);

  if (!validation.valid) {
    return <ChartError message={validation.message} height={height} />;
  }

  return (
    <Box sx={{ width: '100%' }}>
      {data.title ? (
        <Typography component="h3" variant="subtitle1" sx={{ mb: 1, fontWeight: 700 }}>
          {data.title}
        </Typography>
      ) : null}
      <MuiBarChart
        height={height}
        margin={{ left: 48, right: 20, top: 24, bottom: 36 }}
        series={[{ data: data.values ?? [], label: data.unit ? `Usage (${data.unit})` : 'Usage' }]}
        xAxis={[{ scaleType: 'band', data: data.categories ?? [] }]}
        yAxis={[{ min: 0, max: 100 }]}
      />
    </Box>
  );
}
