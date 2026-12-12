import { defineConfig } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: [
  ['list'],
  ['html', { open: 'never' }],
  ['allure-playwright'],
],
  use: {
    baseURL: 'https://www.saucedemo.com',
    channel: 'msedge',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  

  projects: [
  { name: 'level1-e2e', testDir: './tests/level1-e2e' },
  {
    name: 'level2-api',
    testDir: './tests/level2-api',
    use: { baseURL: 'https://automationexercise.com' },
  },
  {
  name: 'level2-hybrid',
  testDir: './tests/level2-hybrid',
  use: { baseURL: 'https://automationexercise.com' },
  },
  {
    name: 'level3-ai',
    testDir: './tests/level-3-openAI',
  },

],
});