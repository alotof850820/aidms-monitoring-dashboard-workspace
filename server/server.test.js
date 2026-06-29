import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp, isMainModule } from '../server.js';

describe('system metrics API', () => {
  const app = createApp();

  it('returns backend health', async () => {
    const response = await request(app).get('/api/health').expect(200);

    expect(response.body).toEqual({
      ok: true,
      service: 'system-metrics-api'
    });
  });

  it('returns the default metrics scenario', async () => {
    const response = await request(app).get('/api/metrics').expect(200);

    expect(response.body.scenario.id).toBe('normal');
    expect(response.body.scenario.history.length).toBeGreaterThanOrEqual(6);
  });

  it('lists available scenario metadata', async () => {
    const response = await request(app).get('/api/scenarios').expect(200);

    expect(response.body.scenarios.map((scenario) => scenario.id)).toEqual([
      'normal',
      'warning',
      'critical'
    ]);
  });

  it('returns a scenario by id', async () => {
    const response = await request(app).get('/api/scenarios/critical').expect(200);

    expect(response.body.scenario.id).toBe('critical');
    expect(response.body.scenario.snapshot.cpu.status).toBe('critical');
  });

  it('returns a clear 404 for an unknown scenario id', async () => {
    const response = await request(app).get('/api/scenarios/missing').expect(404);

    expect(response.body).toEqual({
      error: {
        code: 'SCENARIO_NOT_FOUND',
        message: 'Scenario "missing" was not found.'
      }
    });
  });
});

describe('server startup detection', () => {
  it('matches Windows file paths for direct node execution', () => {
    expect(
      isMainModule(
        'file:///C:/Users/User/OneDrive/%E6%A1%8C%E9%9D%A2/inter2/server.js',
        'C:\\Users\\User\\OneDrive\\桌面\\inter2\\server.js'
      )
    ).toBe(true);
  });
});
