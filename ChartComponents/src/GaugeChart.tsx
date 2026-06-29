import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Gauge } from '@mui/x-charts/Gauge';
import type { ChartComponentProps } from './types';
import { validateGaugeChartData } from './validation';
import { ChartError } from './ChartError';

export function GaugeChart({ data, height = 220 }: ChartComponentProps) {
  const validation = validateGaugeChartData(data);

  if (!validation.valid) {
    return <ChartError message={validation.message} height={height} />;
  }

  return (
    <Stack spacing={1} sx={{ alignItems: 'center', width: '100%' }}>
      {data.title ? (
        <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 700 }}>
          {data.title}
        </Typography>
      ) : null}
      <Box sx={{ height, width: '100%' }}>
        <Gauge
          height={height}
          value={data.value}
          valueMax={data.max}
          valueMin={data.min}
          text={({ value }) => `${Math.round(value ?? 0)}${data.unit ?? ''}`}
        />
      </Box>
    </Stack>
  );
}
