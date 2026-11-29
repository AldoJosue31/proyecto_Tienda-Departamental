import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e/f10",
  workers: 1,
  retries: 0,
  timeout: 90_000,
  outputDir: ".codex-test-results/f10",
  reporter: [["./e2e/accounts/sanitized-reporter.ts", { reportPath: process.env.F10_BROWSER_REPORT ?? ".codex-test-results/f10-report.json" }]],
  use: {
    baseURL: "http://localhost:3105",
    browserName: "chromium",
    trace: "off",
    video: "off",
    screenshot: "off",
    locale: "es-MX",
    viewport: { width: 1440, height: 1000 },
  },
});
