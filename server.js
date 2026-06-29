import cors from 'cors';
import express from 'express';
import { fileURLToPath } from 'node:url';
import {
  getDefaultScenario,
  getScenario,
  listScenarioMetadata
} from './server/metricsData.js';

const port = Number(process.env.PORT ?? 3001);

function normalizeExecutablePath(filePath) {
  return filePath
    .replaceAll('\\', '/')
    .replace(/^\/([A-Za-z]:\/)/, '$1')
    .toLowerCase();
}

export function isMainModule(moduleUrl, argvPath) {
  if (!argvPath) {
    return false;
  }

  return normalizeExecutablePath(fileURLToPath(moduleUrl)) === normalizeExecutablePath(argvPath);
}

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_request, response) => {
    response.json({
      ok: true,
      service: 'system-metrics-api'
    });
  });

  app.get('/api/metrics', (_request, response) => {
    response.json({
      scenario: getDefaultScenario()
    });
  });

  app.get('/api/scenarios', (_request, response) => {
    response.json({
      scenarios: listScenarioMetadata()
    });
  });

  app.get('/api/scenarios/:id', (request, response) => {
    const scenario = getScenario(request.params.id);

    if (!scenario) {
      response.status(404).json({
        error: {
          code: 'SCENARIO_NOT_FOUND',
          message: `Scenario "${request.params.id}" was not found.`
        }
      });
      return;
    }

    response.json({ scenario });
  });

  return app;
}

if (isMainModule(import.meta.url, process.argv[1])) {
  createApp().listen(port, () => {
    console.log(`System metrics API listening on http://localhost:${port}`);
  });
}
