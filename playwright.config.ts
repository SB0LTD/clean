import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: [["html", { open: "never" }], ["list"]],
  timeout: 30000,

  use: {
    baseURL: "http://localhost:3000",
    trace: "on",
    video: {
      mode: "on",
      size: { width: 1440, height: 900 },
    },
    screenshot: "on",
    locale: "he-IL",
    timezoneId: "Asia/Jerusalem",
    viewport: { width: 1440, height: 900 },
    actionTimeout: 15000,
    navigationTimeout: 15000,
  },

  projects: [
    {
      name: "chromium-desktop",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  webServer: {
    command: "bunx serve out -l 3000",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 15000,
  },

  // Output directory for videos and traces
  outputDir: "./test-results",
});
