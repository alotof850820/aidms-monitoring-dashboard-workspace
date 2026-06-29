import { describe, expect, it } from 'vitest';
import {
  getDefaultScenario,
  getScenario,
  listScenarioMetadata,
  scenarioIds
} from './metricsData.js';

const metricKeys = ['cpu', 'memory', 'disk'];

describe('metrics scenario data', () => {
  it('defines the required normal, warning, and critical scenarios', () => {
    expect(scenarioIds).toEqual(['normal', 'warning', 'critical']);

    const metadata = listScenarioMetadata();

    expect(metadata).toHaveLength(3);
    expect(metadata.map((scenario) => scenario.id)).toEqual(scenarioIds);
    expect(metadata.every((scenario) => scenario.name.length > 0)).toBe(true);
  });

  it('returns chart-ready metric snapshots with bounded percentages', () => {
    for (const id of scenarioIds) {
      const scenario = getScenario(id);

      expect(scenario).toBeDefined();
      expect(scenario.id).toBe(id);
      expect(scenario.history.length).toBeGreaterThanOrEqual(6);
      expect(new Date(scenario.snapshot.timestamp).toString()).not.toBe('Invalid Date');

      for (const key of metricKeys) {
        const metric = scenario.snapshot[key];

        expect(metric.usagePercent).toBeGreaterThanOrEqual(0);
        expect(metric.usagePercent).toBeLessThanOrEqual(100);
        expect(['normal', 'warning', 'critical']).toContain(metric.status);
      }
    }
  });

  it('uses normal load as the default metrics scenario', () => {
    expect(getDefaultScenario().id).toBe('normal');
  });

  it('returns undefined for an unknown scenario id', () => {
    expect(getScenario('missing')).toBeUndefined();
  });
});
