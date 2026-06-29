// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BarChart } from './BarChart';
import { GaugeChart } from './GaugeChart';
import { LineChart } from './LineChart';

vi.mock('@mui/x-charts/LineChart', () => ({
  LineChart: () => <div data-testid="mui-line-chart" />
}));

vi.mock('@mui/x-charts/BarChart', () => ({
  BarChart: () => <div data-testid="mui-bar-chart" />
}));

vi.mock('@mui/x-charts/Gauge', () => ({
  Gauge: () => <div data-testid="mui-gauge-chart" />
}));

describe('ChartComponents rendering', () => {
  it('renders an error state for malformed line data', () => {
    render(<LineChart data={{ series: [] }} />);

    expect(screen.getByText('LineChart requires at least one data series.')).toBeInTheDocument();
  });

  it('renders the MUI line chart for valid line data', () => {
    render(
      <LineChart
        data={{
          series: [
            {
              id: 'cpu',
              label: 'CPU',
              data: [
                { x: '08:00', y: 24 },
                { x: '08:02', y: 31 }
              ]
            }
          ]
        }}
      />
    );

    expect(screen.getByTestId('mui-line-chart')).toBeInTheDocument();
  });

  it('renders an error state for malformed bar data', () => {
    render(<BarChart data={{ categories: ['CPU'], values: [] }} />);

    expect(screen.getByText('BarChart requires at least one numeric value.')).toBeInTheDocument();
  });

  it('renders the MUI bar chart for valid bar data', () => {
    render(
      <BarChart
        data={{
          categories: ['CPU', 'Memory', 'Disk'],
          values: [39, 48, 41]
        }}
      />
    );

    expect(screen.getByTestId('mui-bar-chart')).toBeInTheDocument();
  });

  it('renders an error state for malformed gauge data', () => {
    render(<GaugeChart data={{ value: 72, min: 100, max: 0 }} />);

    expect(screen.getByText('GaugeChart requires min to be less than max.')).toBeInTheDocument();
  });

  it('renders the MUI gauge chart for valid gauge data', () => {
    render(<GaugeChart data={{ value: 72, min: 0, max: 100 }} />);

    expect(screen.getByTestId('mui-gauge-chart')).toBeInTheDocument();
  });
});
