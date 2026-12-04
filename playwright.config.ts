import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 10_000 },
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
    ["json", { outputFile: "test-results/results.json" }]
  ],
  use: {
    baseURL: process.env.API_BASE_URL ?? "https://petstore.swagger.io/v2",
    extraHTTPHeaders: {
      Accept: "application/json",
      ...(process.env.API_TOKEN
        ? { Authorization: `Bearer ${process.env.API_TOKEN}` }
        : {})
    },
    ignoreHTTPSErrors: false,
    trace: "retain-on-failure"
  },
  outputDir: "test-results",
  projects: [{ name: "api" }]
});
