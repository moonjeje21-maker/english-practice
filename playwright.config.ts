import { defineConfig, devices } from "@playwright/test";

// 개발 서버(3000번)와 겹치지 않도록 테스트 전용 포트를 씁니다.
const PORT = 3100;
const baseURL = `http://localhost:${PORT}`;

/**
 * 화면 전체(E2E) 테스트 설정.
 * https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  // CI에서 test.only가 남아 있으면 실패시킵니다.
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "html",
  use: {
    baseURL,
    // 실패한 테스트를 다시 돌릴 때 과정을 기록합니다.
    trace: "on-first-retry",
  },

  projects: [
    // Firefox는 CI에서만 돌립니다. 이 Mac에서는 Playwright용 Firefox가
    // "Could not find profile folder" 오류로 실행되지 않습니다(앱 코드와 무관).
    ...(process.env.CI
      ? [{ name: "firefox", use: { ...devices["Desktop Firefox"] } }]
      : []),
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
    { name: "mobile-chrome", use: { ...devices["Pixel 5"] } },
    { name: "mobile-safari", use: { ...devices["iPhone 12"] } },
  ],

  // 테스트 전에 실제 배포와 같은 방식(빌드 후 실행)으로 앱을 띄웁니다.
  webServer: {
    command: `npm run build && npm run start -- --port ${PORT}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
