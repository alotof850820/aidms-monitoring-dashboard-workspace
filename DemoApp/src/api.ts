import type { MetricScenario, ScenarioMetadata } from './types';

type ScenarioResponse = {
  scenario: MetricScenario;
};

type ScenarioListResponse = {
  scenarios: ScenarioMetadata[];
};

export type DashboardApi = {
  fetchDefaultMetrics: () => Promise<MetricScenario>;
  fetchScenarios: () => Promise<ScenarioMetadata[]>;
  fetchScenario: (id: string) => Promise<MetricScenario>;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? '';

async function requestJson<T>(path: string): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const dashboardApi: DashboardApi = {
  async fetchDefaultMetrics() {
    const data = await requestJson<ScenarioResponse>('/api/metrics');
    return data.scenario;
  },

  async fetchScenarios() {
    const data = await requestJson<ScenarioListResponse>('/api/scenarios');
    return data.scenarios;
  },

  async fetchScenario(id) {
    const data = await requestJson<ScenarioResponse>(`/api/scenarios/${id}`);
    return data.scenario;
  }
};
