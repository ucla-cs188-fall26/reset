import { defineConfig } from "@playwright/test"

// App Store 6.9" iPhone screenshots: 440x956 CSS px at 3x = 1320x2868.
// Run: npm run store:screenshots
const port = process.env.PLAYWRIGHT_PORT ?? "3000"

export default defineConfig({
  testDir: "./scripts/store",
  testMatch: "*.shots.ts",
  reporter: "list",
  use: {
    baseURL: `http://localhost:${port}`,
    viewport: { width: 440, height: 956 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148",
  },
  webServer: {
    command: `npm run build && npm start -- -l ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
})
