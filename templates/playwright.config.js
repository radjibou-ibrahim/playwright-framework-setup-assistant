
const { defineConfig, devices } = require("@playwright/test");

/**
 * Configuration du framework Playwright.
 * Les paramètres peuvent être adaptés à chaque application.
 */
module.exports = defineConfig({
  testDir: "./tests",

  // Exécution des tests
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // Rapports
  reporter: [
    ["list"],
    ["html", { open: "never" }]
  ],

  // Paramètres communs
  use: {
    baseURL: process.env.BASE_URL || "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure"
  },

  // Navigateurs
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ]
});
