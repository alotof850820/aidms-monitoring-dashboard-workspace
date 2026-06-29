# AIDMS System Monitoring Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an interview-ready React/TypeScript monitoring dashboard, reusable ChartComponents package, and Node.js metrics API from `spec.json`.

**Architecture:** Use a root npm workspace with `ChartComponents` and `DemoApp`. Keep backend scenario generation in `server/metricsData.js`, expose routes in `server.js`, keep chart validation inside `ChartComponents`, and keep API fetching/dashboard composition inside `DemoApp`.

**Tech Stack:** Node.js, Express, React, TypeScript, Vite, Vitest, React Testing Library, @mui/material, @mui/x-charts.

---

## File Structure

- Create `package.json`: root workspace scripts for install, dev, build, tests, backend start, frontend start.
- Create `server.js`: Express API process and route registration.
- Create `server/metricsData.js`: deterministic normal/warning/critical scenarios and helpers.
- Create `server/metricsData.test.js`: API scenario data tests.
- Create `server/server.test.js`: backend route tests with Supertest.
- Create `ChartComponents/package.json`: local npm package metadata.
- Create `ChartComponents/tsconfig.json`: package TypeScript config.
- Create `ChartComponents/src/types.ts`: shared chart types.
- Create `ChartComponents/src/validation.ts`: chart input validators.
- Create `ChartComponents/src/validation.test.ts`: validator tests.
- Create `ChartComponents/src/ChartError.tsx`: reusable MUI error display.
- Create `ChartComponents/src/LineChart.tsx`: reusable line chart.
- Create `ChartComponents/src/BarChart.tsx`: reusable bar chart.
- Create `ChartComponents/src/GaugeChart.tsx`: reusable gauge chart.
- Create `ChartComponents/src/index.ts`: public exports.
- Create `ChartComponents/README.md`: package usage notes.
- Create `DemoApp/package.json`: Vite React app metadata.
- Create `DemoApp/index.html`: Vite HTML entry.
- Create `DemoApp/tsconfig.json`: app TypeScript config.
- Create `DemoApp/vite.config.ts`: Vite config with React plugin.
- Create `DemoApp/src/main.tsx`: React entry point.
- Create `DemoApp/src/App.tsx`: dashboard layout and state.
- Create `DemoApp/src/api.ts`: backend API client.
- Create `DemoApp/src/types.ts`: dashboard data types.
- Create `DemoApp/src/App.test.tsx`: dashboard rendering/error tests.
- Create `DemoApp/src/styles.css`: responsive app styling.
- Create `DemoApp/README.md`: app-specific usage notes.
- Create `README.md`: assignment mapping, installation, startup, testing, verification.

## Tasks

### Task 1: Workspace and backend tests

- [ ] Create root `package.json` with npm workspaces and scripts.
- [ ] Create `server/metricsData.test.js` first, asserting three scenarios exist, each scenario has valid percentages and non-empty history, and missing ids return `undefined`.
- [ ] Run `npm test -- server/metricsData.test.js` and verify it fails because `server/metricsData.js` does not exist.
- [ ] Create `server/metricsData.js` with deterministic normal, warning, and critical datasets.
- [ ] Run `npm test -- server/metricsData.test.js` and verify it passes.
- [ ] Create `server/server.test.js` first, asserting `/api/health`, `/api/metrics`, `/api/scenarios`, `/api/scenarios/:id`, and unknown scenario 404 behavior.
- [ ] Run `npm test -- server/server.test.js` and verify it fails because `server.js` does not export the app factory yet.
- [ ] Create `server.js` with an Express app factory, JSON responses, CORS, and local listen behavior.
- [ ] Run `npm test -- server/server.test.js` and verify it passes.

### Task 2: ChartComponents package

- [ ] Create `ChartComponents/package.json` and `ChartComponents/tsconfig.json`.
- [ ] Create `ChartComponents/src/validation.test.ts` first, asserting valid/invalid line, bar, and gauge data behavior.
- [ ] Run `npm test -- ChartComponents/src/validation.test.ts` and verify it fails because validators do not exist.
- [ ] Create `ChartComponents/src/types.ts` and `ChartComponents/src/validation.ts`.
- [ ] Run `npm test -- ChartComponents/src/validation.test.ts` and verify it passes.
- [ ] Create `ChartComponents/src/ChartError.tsx`, `LineChart.tsx`, `BarChart.tsx`, `GaugeChart.tsx`, and `index.ts`.
- [ ] Run `npm run typecheck --workspace ChartComponents` and verify the package typechecks.

### Task 3: DemoApp dashboard

- [ ] Create `DemoApp/package.json`, `index.html`, `tsconfig.json`, `vite.config.ts`, and app source directories.
- [ ] Create `DemoApp/src/App.test.tsx` first, asserting loading state, scenario selector, metrics summary text, and API error state.
- [ ] Run `npm test -- DemoApp/src/App.test.tsx` and verify it fails because the app is not implemented.
- [ ] Create `DemoApp/src/types.ts`, `DemoApp/src/api.ts`, `DemoApp/src/main.tsx`, `DemoApp/src/App.tsx`, and `DemoApp/src/styles.css`.
- [ ] Run `npm test -- DemoApp/src/App.test.tsx` and verify it passes.
- [ ] Run `npm run typecheck --workspace DemoApp` and verify the app typechecks.
- [ ] Run `npm run build --workspace DemoApp` and verify the production build succeeds.

### Task 4: Documentation and final verification

- [ ] Create `ChartComponents/README.md`, `DemoApp/README.md`, and root `README.md`.
- [ ] Run `npm test` and verify all tests pass.
- [ ] Run `npm run typecheck` and verify all TypeScript checks pass.
- [ ] Run `npm run build` and verify package/app builds pass.
- [ ] Start `node server.js` and verify `/api/health` returns `{ "ok": true }`.
- [ ] Start the frontend dev server and verify the local URL is available.
- [ ] Append `docs/progress.md` with completed implementation and verification notes.
- [ ] Keep `docs/feature_list.json` aligned with the active WIP state.

## Self-Review

- Spec coverage: F001 is covered by Task 2; F002 by Task 1; F003 by Task 3; F004 by Task 4.
- Placeholder scan: no TBD/TODO language remains in this plan.
- Type consistency: chart data and metric scenario naming matches `spec.json`.
