import type { ChartData, ChartPoint, ChartSeries, ValidationResult } from './types';

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function validPoint(point: ChartPoint) {
  return (hasText(point.x) || isFiniteNumber(point.x)) && isFiniteNumber(point.y);
}

function validSeries(series: ChartSeries) {
  return hasText(series.id) && hasText(series.label) && series.data.every(validPoint);
}

export function validateLineChartData(data: ChartData): ValidationResult {
  if (!Array.isArray(data.series) || data.series.length === 0) {
    return {
      valid: false,
      message: 'LineChart requires at least one data series.'
    };
  }

  if (data.series.some((series) => !Array.isArray(series.data) || series.data.length < 2)) {
    return {
      valid: false,
      message: 'LineChart requires each series to include at least two data points.'
    };
  }

  if (data.series.some((series) => !validSeries(series))) {
    return {
      valid: false,
      message: 'LineChart received malformed series data.'
    };
  }

  return { valid: true };
}

export function validateBarChartData(data: ChartData): ValidationResult {
  if (!Array.isArray(data.categories) || data.categories.length === 0) {
    return {
      valid: false,
      message: 'BarChart requires at least one category.'
    };
  }

  if (!Array.isArray(data.values) || data.values.length === 0) {
    return {
      valid: false,
      message: 'BarChart requires at least one numeric value.'
    };
  }

  if (data.categories.length !== data.values.length) {
    return {
      valid: false,
      message: 'BarChart requires categories and values to have the same length.'
    };
  }

  if (data.categories.some((category) => !hasText(category)) || data.values.some((value) => !isFiniteNumber(value))) {
    return {
      valid: false,
      message: 'BarChart received malformed category or value data.'
    };
  }

  return { valid: true };
}

export function validateGaugeChartData(data: ChartData): ValidationResult {
  if (!isFiniteNumber(data.value) || !isFiniteNumber(data.min) || !isFiniteNumber(data.max)) {
    return {
      valid: false,
      message: 'GaugeChart requires value, min, and max to be finite numbers.'
    };
  }

  if (data.min >= data.max) {
    return {
      valid: false,
      message: 'GaugeChart requires min to be less than max.'
    };
  }

  if (data.value < data.min || data.value > data.max) {
    return {
      valid: false,
      message: 'GaugeChart requires value to be within min and max.'
    };
  }

  return { valid: true };
}
