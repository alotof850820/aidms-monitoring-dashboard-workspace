// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import type { DashboardApi } from './api';
import type { MetricScenario } from './types';

vi.mock('chart-components', () => ({
  BarChart: () => <div data-testid="bar-chart" />,
  GaugeChart: ({ data }: { data: { title?: string; value?: number } }) => (
    <div data-testid={`gauge-${data.title}`}>{data.value}</div>
  ),
  LineChart: () => <div data-testid="line-chart" />
}));

afterEach(() => {
  cleanup();
});

function createScenario(id: 'normal' | 'warning' | 'critical', cpu: number): MetricScenario {
  const status = cpu >= 85 ? 'critical' : cpu >= 65 ? 'warning' : 'normal';

  return {
    id,
    name: `${id} load`,
    description: `${id} scenario`,
    snapshot: {
      timestamp: '2026-06-27T08:00:00.000Z',
      cpu: { usagePercent: cpu, status },
      memory: { usagePercent: cpu + 1, usedGb: 30, totalGb: 64, status },
      disk: { usagePercent: cpu + 2, usedGb: 400, totalGb: 1024, status }
    },
    history: [
      {
        timestamp: '2026-06-27T08:00:00.000Z',
        cpu: { usagePercent: cpu - 2, status },
        memory: { usagePercent: cpu - 1, usedGb: 28, totalGb: 64, status },
        disk: { usagePercent: cpu, usedGb: 390, totalGb: 1024, status }
      },
      {
        timestamp: '2026-06-27T08:02:00.000Z',
        cpu: { usagePercent: cpu, status },
        memory: { usagePercent: cpu + 1, usedGb: 30, totalGb: 64, status },
        disk: { usagePercent: cpu + 2, usedGb: 400, totalGb: 1024, status }
      }
    ]
  };
}

function createApi(overrides: Partial<DashboardApi> = {}): DashboardApi {
  const normal = createScenario('normal', 39);
  const critical = createScenario('critical', 96);

  return {
    fetchDefaultMetrics: vi.fn().mockResolvedValue(normal),
    fetchScenario: vi.fn().mockResolvedValue(critical),
    fetchScenarios: vi.fn().mockResolvedValue([
      { id: 'normal', name: 'Normal load', description: 'Normal scenario' },
      { id: 'warning', name: 'Warning load', description: 'Warning scenario' },
      { id: 'critical', name: 'Critical load', description: 'Critical scenario' }
    ]),
    ...overrides
  };
}

describe('AIDMS dashboard app', () => {
  it('renders loading state and then the default metrics', async () => {
    render(<App api={createApi()} refreshIntervalMs={0} />);

    expect(screen.getByText('Loading monitoring data...')).toBeInTheDocument();

    expect(await screen.findByText('normal load')).toBeInTheDocument();
    expect(screen.getByText('CPU')).toBeInTheDocument();
    expect(screen.getByText('39%')).toBeInTheDocument();
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument();
  });

  it('loads a selected scenario from the selector', async () => {
    const api = createApi();

    render(<App api={api} refreshIntervalMs={0} />);

    await screen.findByText('normal load');
    fireEvent.change(screen.getByLabelText('Scenario'), {
      target: { value: 'critical' }
    });

    await waitFor(() => expect(api.fetchScenario).toHaveBeenCalledWith('critical'));
    expect(await screen.findByText('critical load')).toBeInTheDocument();
    expect(screen.getByText('96%')).toBeInTheDocument();
  });

  it('renders a clear API error state', async () => {
    const api = createApi({
      fetchDefaultMetrics: vi.fn().mockRejectedValue(new Error('network down'))
    });

    render(<App api={api} refreshIntervalMs={0} />);

    expect(await screen.findByText('Unable to load monitoring data.')).toBeInTheDocument();
    expect(screen.getByText('network down')).toBeInTheDocument();
  });
});
