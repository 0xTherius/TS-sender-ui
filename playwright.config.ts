import { defineConfig, devices, chromium } from '@playwright/test';

// Явно прокидываем env для Synpress, чтобы MetaMask расширение всегда подхватывалось.
process.env.SYN_BROWSER ??= 'chromium';
process.env.SYN_PLAYWRIGHT_CHROMIUM_PATH ??= chromium.executablePath();
process.env.METAMASK_VERSION ??= '12.1.1';

const synBrowserPath = process.env.SYN_PLAYWRIGHT_CHROMIUM_PATH;

export default defineConfig({
  testDir: 'test/playwright',
  fullyParallel: false, // MetaMask не поддерживает параллельное выполнение
  timeout: 120000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1, // MetaMask требует 1 воркер

  reporter: [
    ['html'],
    ['list'], // Добавил для удобного вывода в консоль
  ],

  use: {
    baseURL: 'http://127.0.0.1:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure', // Скриншот при падении теста
  },

  // Убрал projects с setup - Synpress v4 сам кэширует wallet через defineWalletSetup
  // Фикстуры подключаются напрямую в тестах через testWithSynpress(metaMaskFixtures(setup))
  projects: [
    {
      name: 'chrome',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chromium',
        launchOptions: {
          executablePath: synBrowserPath,
        },
      },
    },
  ],

  webServer: {
    command: 'pnpm run dev',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
