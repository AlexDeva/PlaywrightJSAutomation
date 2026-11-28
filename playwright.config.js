import { defineConfig, devices } from '@playwright/test';
import { appConfig } from './config/env.config.js';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 60_000,
  expect: {
    timeout: 30_000,
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'saucedemo-chromium',
      testMatch: 'saucedemo.spec.js',
      use: { ...devices['Desktop Chrome'], baseURL: appConfig.sauceDemoBaseUrl },
    },
    {
      name: 'saucedemo-firefox',
      testMatch: 'saucedemo.spec.js',
      use: { ...devices['Desktop Firefox'], baseURL: appConfig.sauceDemoBaseUrl },
    },
    {
      name: 'playground-chromium',
      testMatch: 'ui-testing-playground.spec.js',
      use: { ...devices['Desktop Chrome'], baseURL: appConfig.uiPlaygroundBaseUrl },
    },
    {
      name: 'playground-firefox',
      testMatch: 'ui-testing-playground.spec.js',
      use: { ...devices['Desktop Firefox'], baseURL: appConfig.uiPlaygroundBaseUrl },
    },
  ],
});
