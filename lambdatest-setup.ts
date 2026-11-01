import { test as base, expect, type Page } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

const username = process.env.LT_USERNAME;
const accessKey = process.env.LT_ACCESS_KEY;

if (!username || !accessKey) {
  throw new Error("Missing LT_USERNAME or LT_ACCESS_KEY in .env");
}

type LambdaTestCapabilities = {
  browserName: string;
  browserVersion: string;
  "LT:Options": {
    platform: string;
    build: string;
    name: string;
    user: string;
    accessKey: string;
    network: boolean;
    video: boolean;
    console: boolean;
    visual: boolean;
  };
};

const buildCapabilities = (
  projectName: string,
  testName: string
): LambdaTestCapabilities => {
  const config = projectName.split("@lambdatest")[0] ?? "";
  const [browserName, browserVersion, platform] = config.split(":");
  const lambdaTestPlatform =
    platform === "Windows10"
      ? "Windows 10"
      : platform === "macOSSequoia"
        ? "macOS Sequoia"
        : platform === "Linux"
          ? "Linux"
          : platform || "Windows 10";

  return {
    browserName: browserName || "Chrome",
    browserVersion: browserVersion || "latest",
    "LT:Options": {
      platform: lambdaTestPlatform,
      build: "Playwright 102 Assignment",
      name: testName,
      user: username,
      accessKey,
      network: true,
      video: true,
      console: true,
      visual: true,
    },
  };
};

const test = base.extend<{ page: Page }>({
  page: async ({ playwright }, use, testInfo) => {
    const fileName = testInfo.file.split(/[/\\]/).pop() ?? testInfo.file;
    const isLambdaTest = testInfo.project.name.includes("@lambdatest");

    if (!isLambdaTest) {
      const browser = await playwright.chromium.launch();
      const page = await browser.newPage();
      try {
        await use(page);
      } finally {
        await page.close();
        await browser.close();
      }
      return;
    }

    const capabilities = buildCapabilities(
      testInfo.project.name,
      `${testInfo.title} - ${fileName}`
    );
    const wsEndpoint = `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
      JSON.stringify(capabilities)
    )}`;

    const browser = await playwright.chromium.connect(wsEndpoint, {
      timeout: 120_000,
    });
    const page = await browser.newPage();

    try {
      await use(page);

      const testStatus = {
        action: "setTestStatus",
        arguments: {
          status: testInfo.status === "passed" ? "passed" : "failed",
          remark: testInfo.error?.message ?? "",
        },
      };

      await page.evaluate(
        (action: string) => {
          void action;
        },
        `lambdatest_action: ${JSON.stringify(testStatus)}`
      );
    } finally {
      await page.close();
      await browser.close();
    }
  },
});

export { test, expect };
