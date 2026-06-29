export type MetricStatus = 'normal' | 'warning' | 'critical';

export type CpuMetric = {
  usagePercent: number;
  status: MetricStatus;
};

export type CapacityMetric = {
  usagePercent: number;
  usedGb: number;
  totalGb: number;
  status: MetricStatus;
};

export type MetricSnapshot = {
  timestamp: string;
  cpu: CpuMetric;
  memory: CapacityMetric;
  disk: CapacityMetric;
};

export type ScenarioMetadata = {
  id: string;
  name: string;
  description: string;
};

export type MetricScenario = ScenarioMetadata & {
  snapshot: MetricSnapshot;
  history: MetricSnapshot[];
};
