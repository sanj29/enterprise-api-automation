import { defineConfig } from "@playwright/test";
import { env } from "./src/config/env";

const baseURL = `${env.baseUrl}/`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: env.timeout,
  expect: { timeout: 10_000 },
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
    ["json", { outputFile: "test-results/results.json" }]
  ],
  use: {
    baseURL,
    extraHTTPHeaders: {
      Accept: "application/json",
      ...(env.apiToken ? { Authorization: `Bearer ${env.apiToken}` } : {})
    },
    ignoreHTTPSErrors: false,
    trace: "retain-on-failure"
  },
  outputDir: "test-results",
  projects: [{ name: "api" }]
});
