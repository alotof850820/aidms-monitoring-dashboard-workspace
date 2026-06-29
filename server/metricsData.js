export const scenarioIds = ['normal', 'warning', 'critical'];

const baseTime = Date.parse('2026-06-27T08:00:00.000Z');

function statusFor(usagePercent) {
  if (usagePercent >= 85) {
    return 'critical';
  }

  if (usagePercent >= 65) {
    return 'warning';
  }

  return 'normal';
}

function metric(usagePercent, totalGb) {
  const usedGb = Number(((usagePercent / 100) * totalGb).toFixed(1));

  return {
    usagePercent,
    usedGb,
    totalGb,
    status: statusFor(usagePercent)
  };
}

function snapshot(minutesFromBase, cpuPercent, memoryPercent, diskPercent) {
  return {
    timestamp: new Date(baseTime + minutesFromBase * 60_000).toISOString(),
    cpu: {
      usagePercent: cpuPercent,
      status: statusFor(cpuPercent)
    },
    memory: metric(memoryPercent, 64),
    disk: metric(diskPercent, 1024)
  };
}

function createScenario(id, name, description, points) {
  const history = points.map((point, index) => snapshot(index * 2, ...point));

  return {
    id,
    name,
    description,
    snapshot: history.at(-1),
    history
  };
}

const scenarios = [
  createScenario('normal', 'Normal load', 'Stable usage with plenty of available capacity.', [
    [24, 38, 31],
    [28, 40, 33],
    [31, 42, 34],
    [29, 43, 36],
    [35, 45, 38],
    [39, 48, 41]
  ]),
  createScenario('warning', 'Warning load', 'Elevated resource pressure that needs attention.', [
    [66, 70, 71],
    [70, 72, 73],
    [73, 76, 75],
    [75, 78, 79],
    [78, 81, 80],
    [80, 83, 82]
  ]),
  createScenario('critical', 'Critical load', 'Sustained saturation requiring immediate action.', [
    [86, 87, 86],
    [88, 90, 88],
    [91, 92, 90],
    [94, 94, 91],
    [96, 95, 93],
    [98, 97, 95]
  ])
];

export function listScenarioMetadata() {
  return scenarios.map(({ id, name, description }) => ({ id, name, description }));
}

export function getScenario(id) {
  return scenarios.find((scenario) => scenario.id === id);
}

export function getDefaultScenario() {
  return getScenario('normal');
}
