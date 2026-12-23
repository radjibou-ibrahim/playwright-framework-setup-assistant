require("dotenv").config();

const { defineConfig, devices } = require("@playwright/test");
const path = require("path");

module.exports = defineConfig({
  testDir: path.resolve(__dirname, "./"),
  testMatch: "**/*.example.spec.js",

  timeout: 30_000,
  expect: {
    timeout: 5_000
  },
  outputDir: path.resolve(__dirname, "../test-results/examples"),

  reporter: [["list"]],

  use: {
    baseURL: process.env.BASE_URL || "http://localhost:3000",
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure"
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ]
});
