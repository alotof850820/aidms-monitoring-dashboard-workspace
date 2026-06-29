import { useEffect, useMemo, useState } from 'react';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ThemeProvider from '@mui/material/styles/ThemeProvider';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';
import { BarChart, GaugeChart, LineChart } from 'chart-components';
import { dashboardApi, type DashboardApi } from './api';
import type { CapacityMetric, CpuMetric, MetricScenario, MetricStatus, MetricSnapshot } from './types';
import './styles.css';

type AppProps = {
  api?: DashboardApi;
  refreshIntervalMs?: number;
};

type LoadError = {
  title: string;
  message: string;
};

const theme = createTheme({
  palette: {
    primary: {
      main: '#006c67'
    },
    warning: {
      main: '#b7791f'
    },
    error: {
      main: '#c2412d'
    },
    background: {
      default: '#f7f8f6'
    }
  },
  shape: {
    borderRadius: 8
  },
  typography: {
    fontFamily: [
      'Inter',
      'Segoe UI',
      'Arial',
      'sans-serif'
    ].join(',')
  }
});

function statusColor(status: MetricStatus) {
  if (status === 'critical') {
    return 'error';
  }

  if (status === 'warning') {
    return 'warning';
  }

  return 'success';
}

function formatTime(timestamp: string) {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date(timestamp));
}

function percentLabel(value: number) {
  return `${Math.round(value)}%`;
}

function metricStatus(metric: CpuMetric | CapacityMetric) {
  return metric.status;
}

function metricDetail(metric: CpuMetric | CapacityMetric) {
  if ('usedGb' in metric) {
    return `${metric.usedGb} GB / ${metric.totalGb} GB`;
  }

  return 'Current processor load';
}

function buildLineData(history: MetricSnapshot[]) {
  return {
    title: 'Usage trend',
    unit: '%',
    series: [
      {
        id: 'cpu',
        label: 'CPU',
        data: history.map((point) => ({
          x: formatTime(point.timestamp),
          y: point.cpu.usagePercent
        }))
      },
      {
        id: 'memory',
        label: 'Memory',
        data: history.map((point) => ({
          x: formatTime(point.timestamp),
          y: point.memory.usagePercent
        }))
      },
      {
        id: 'disk',
        label: 'Disk',
        data: history.map((point) => ({
          x: formatTime(point.timestamp),
          y: point.disk.usagePercent
        }))
      }
    ]
  };
}

function buildBarData(snapshot: MetricSnapshot) {
  return {
    title: 'Resource comparison',
    categories: ['CPU', 'Memory', 'Disk'],
    values: [
      snapshot.cpu.usagePercent,
      snapshot.memory.usagePercent,
      snapshot.disk.usagePercent
    ],
    unit: '%'
  };
}

function buildGaugeData(title: string, value: number) {
  return {
    title,
    value,
    min: 0,
    max: 100,
    unit: '%'
  };
}

function MetricPanel({
  label,
  metric
}: {
  label: string;
  metric: CpuMetric | CapacityMetric;
}) {
  return (
    <Paper className="metric-panel" elevation={0}>
      <Stack spacing={1.5}>
        <Stack direction="row" justifyContent="space-between" spacing={2}>
          <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 700 }}>
            {label}
          </Typography>
          <Chip
            color={statusColor(metricStatus(metric))}
            label={metricStatus(metric)}
            size="small"
            variant="outlined"
          />
        </Stack>
        <Typography component="p" variant="h4" sx={{ fontWeight: 800 }}>
          {percentLabel(metric.usagePercent)}
        </Typography>
        <Typography color="text.secondary" variant="body2">
          {metricDetail(metric)}
        </Typography>
      </Stack>
    </Paper>
  );
}

export function App({ api = dashboardApi, refreshIntervalMs = 5000 }: AppProps) {
  const [scenario, setScenario] = useState<MetricScenario | null>(null);
  const [scenarioOptions, setScenarioOptions] = useState<MetricScenario['id'][]>([]);
  const [selectedScenarioId, setSelectedScenarioId] = useState('normal');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<LoadError | null>(null);

  useEffect(() => {
    let active = true;

    async function loadInitialData() {
      setLoading(true);
      setError(null);

      try {
        const [options, nextScenario] = await Promise.all([
          api.fetchScenarios(),
          api.fetchDefaultMetrics()
        ]);

        if (!active) {
          return;
        }

        setScenarioOptions(options.map((option) => option.id));
        setScenario(nextScenario);
        setSelectedScenarioId(nextScenario.id);
      } catch (caughtError) {
        if (!active) {
          return;
        }

        setError({
          title: 'Unable to load monitoring data.',
          message: caughtError instanceof Error ? caughtError.message : 'Unknown API error'
        });
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadInitialData();

    return () => {
      active = false;
    };
  }, [api]);

  useEffect(() => {
    if (!refreshIntervalMs || !scenario) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      void api.fetchScenario(selectedScenarioId).then(setScenario).catch((caughtError) => {
        setError({
          title: 'Unable to refresh monitoring data.',
          message: caughtError instanceof Error ? caughtError.message : 'Unknown API error'
        });
      });
    }, refreshIntervalMs);

    return () => {
      window.clearInterval(timer);
    };
  }, [api, refreshIntervalMs, scenario, selectedScenarioId]);

  const lineData = useMemo(() => (scenario ? buildLineData(scenario.history) : null), [scenario]);
  const barData = useMemo(() => (scenario ? buildBarData(scenario.snapshot) : null), [scenario]);
  const selectorOptions = scenarioOptions.length > 0 ? scenarioOptions : [selectedScenarioId];

  async function handleScenarioChange(nextScenarioId: string) {
    setSelectedScenarioId(nextScenarioId);
    setLoading(true);
    setError(null);

    try {
      const nextScenario = await api.fetchScenario(nextScenarioId);
      setScenario(nextScenario);
    } catch (caughtError) {
      setError({
        title: 'Unable to load monitoring data.',
        message: caughtError instanceof Error ? caughtError.message : 'Unknown API error'
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className="app-shell">
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <Box className="dashboard-header">
              <Box>
                <Typography component="h1" variant="h4" sx={{ fontWeight: 800 }}>
                  AIDMS System Monitor
                </Typography>
                <Typography color="text.secondary" variant="body1">
                  {scenario?.name ?? 'Preparing metrics'}
                </Typography>
              </Box>
              <TextField
                label="Scenario"
                onChange={(event) => void handleScenarioChange(event.target.value)}
                select
                SelectProps={{ native: true }}
                size="small"
                value={selectedScenarioId}
                sx={{ minWidth: 220 }}
              >
                {selectorOptions.map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
              </TextField>
            </Box>

            {loading ? (
              <Paper className="loading-panel" elevation={0}>
                <CircularProgress size={28} />
                <Typography>Loading monitoring data...</Typography>
              </Paper>
            ) : null}

            {error ? (
              <Alert severity="error">
                <AlertTitle>{error.title}</AlertTitle>
                {error.message}
              </Alert>
            ) : null}

            {scenario ? (
              <>
                <Box className="metric-grid">
                  <MetricPanel label="CPU" metric={scenario.snapshot.cpu} />
                  <MetricPanel label="Memory" metric={scenario.snapshot.memory} />
                  <MetricPanel label="Disk" metric={scenario.snapshot.disk} />
                </Box>

                <Box className="gauge-grid">
                  <Paper className="chart-panel" elevation={0}>
                    <GaugeChart data={buildGaugeData('CPU', scenario.snapshot.cpu.usagePercent)} />
                  </Paper>
                  <Paper className="chart-panel" elevation={0}>
                    <GaugeChart data={buildGaugeData('Memory', scenario.snapshot.memory.usagePercent)} />
                  </Paper>
                  <Paper className="chart-panel" elevation={0}>
                    <GaugeChart data={buildGaugeData('Disk', scenario.snapshot.disk.usagePercent)} />
                  </Paper>
                </Box>

                <Box className="chart-grid">
                  <Paper className="chart-panel chart-panel-wide" elevation={0}>
                    {lineData ? <LineChart data={lineData} /> : null}
                  </Paper>
                  <Paper className="chart-panel" elevation={0}>
                    {barData ? <BarChart data={barData} /> : null}
                  </Paper>
                </Box>
              </>
            ) : null}
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
