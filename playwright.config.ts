import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

const username = process.env.LT_USERNAME;
const accessKey = process.env.LT_ACCESS_KEY;

if (!username || !accessKey) {
  throw new Error("Missing LT_USERNAME or LT_ACCESS_KEY in .env");
}

const cloudWs = (capabilities: Record<string, unknown>): string =>
  `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
    JSON.stringify(capabilities)
  )}`;

export default defineConfig({
  testDir: "./tests",
  reporter: [["html", { open: "never" }]],
  timeout: 240_000,
  use: {
    navigationTimeout: 60_000,
    actionTimeout: 30_000,
  },
  expect: { timeout: 15_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  projects: [
    {
      name: "Chrome:latest:Windows10@lambdatest",
      use: {
        viewport: { width: 1920, height: 1080 },
        connectOptions: {
          wsEndpoint: cloudWs({
            browserName: "Chrome",
            browserVersion: "latest",
            "LT:Options": {
              platform: "Windows 10",
              build: "Playwright 102 Assignment",
              name: "Chrome Windows test",
              user: username,
              accessKey,
            },
          }),
        },
      },
    },
    {
      name: "Chrome:latest:Linux@lambdatest",
      use: {
        viewport: { width: 1920, height: 1080 },
        connectOptions: {
          wsEndpoint: cloudWs({
            browserName: "Chrome",
            browserVersion: "latest",
            "LT:Options": {
              platform: "Linux",
              build: "Playwright 102 Assignment",
              name: "Chrome Linux test",
              user: username,
              accessKey,
            },
          }),
        },
      },
    },
  ],
});
