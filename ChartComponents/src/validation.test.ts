import { describe, expect, it } from 'vitest';
import {
  validateBarChartData,
  validateGaugeChartData,
  validateLineChartData
} from './validation';

describe('chart data validation', () => {
  it('accepts line data with at least one series and two finite points', () => {
    const result = validateLineChartData({
      title: 'CPU history',
      series: [
        {
          id: 'cpu',
          label: 'CPU',
          data: [
            { x: '08:00', y: 24 },
            { x: '08:02', y: 31 }
          ]
        }
      ],
      unit: '%'
    });

    expect(result).toEqual({ valid: true });
  });

  it('rejects line data with too few points', () => {
    const result = validateLineChartData({
      series: [
        {
          id: 'cpu',
          label: 'CPU',
          data: [{ x: '08:00', y: 24 }]
        }
      ]
    });

    expect(result).toEqual({
      valid: false,
      message: 'LineChart requires each series to include at least two data points.'
    });
  });

  it('accepts bar data with matching categories and values', () => {
    const result = validateBarChartData({
      title: 'Resource usage',
      categories: ['CPU', 'Memory', 'Disk'],
      values: [39, 48, 41],
      unit: '%'
    });

    expect(result).toEqual({ valid: true });
  });

  it('rejects bar data with mismatched category and value lengths', () => {
    const result = validateBarChartData({
      categories: ['CPU', 'Memory'],
      values: [39]
    });

    expect(result).toEqual({
      valid: false,
      message: 'BarChart requires categories and values to have the same length.'
    });
  });

  it('accepts gauge data with value inside a valid range', () => {
    const result = validateGaugeChartData({
      title: 'CPU',
      value: 72,
      min: 0,
      max: 100,
      unit: '%'
    });

    expect(result).toEqual({ valid: true });
  });

  it('rejects gauge data when min is not less than max', () => {
    const result = validateGaugeChartData({
      value: 72,
      min: 100,
      max: 0
    });

    expect(result).toEqual({
      valid: false,
      message: 'GaugeChart requires min to be less than max.'
    });
  });

  it('rejects non-finite numeric values', () => {
    const result = validateGaugeChartData({
      value: Number.NaN,
      min: 0,
      max: 100
    });

    expect(result).toEqual({
      valid: false,
      message: 'GaugeChart requires value, min, and max to be finite numbers.'
    });
  });
});
