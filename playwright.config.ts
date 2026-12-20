import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://127.0.0.1:3210",
    channel: "chrome",
    headless: true,
    viewport: { width: 1440, height: 900 },
    locale: "fr-FR",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "pnpm start --port 3210",
    url: "http://127.0.0.1:3210",
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
