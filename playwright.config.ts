import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
if (existsSync(".env")) process.loadEnvFile(".env");

if (
  process.env.AUTH_URL !== "http://localhost:3000" ||
  !["localhost", "127.0.0.1"].includes(new URL(process.env.DATABASE_URL || "mysql://missing").hostname) ||
  process.env.R2_BUCKET
) {
  throw new Error("Run browser tests only against a disposable local demo with local uploads");
}

export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  timeout: 45000,
  use: {
    baseURL: "http://localhost:3000",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "npm start",
    url: "http://localhost:3000/admin/login",
    reuseExistingServer: false,
  },
});
