import path from "node:path";
import { defineConfig } from "@playwright/test";

const evidence = process.env.MDD_F05_REPORT_DIR;
if (!evidence) throw new Error("Define MDD_F05_REPORT_DIR con el directorio desechable de la ejecución.");

export default defineConfig({
  testDir: "./e2e/mdd",
  testMatch: "pick-pack.spec.ts",
  workers: 1,
  retries: 0,
  timeout: 120_000,
  expect: { timeout: 20_000 },
  outputDir: path.join(evidence, "playwright"),
  reporter: [["./e2e/accounts/sanitized-reporter.ts", {
    reportPath: path.join(evidence, "browser.json"),
    project: "mdd-f05-pick-pack",
    scope: "Playwright, HTTP, PostgreSQL y publicación confirmada en el Compose desechable de F05",
  }]],
  use: {
    baseURL: "http://localhost:33005",
    browserName: "chromium",
    viewport: { width: 1440, height: 1000 },
    locale: "es-MX",
    trace: "off",
    video: "off",
    screenshot: "off",
  },
});
