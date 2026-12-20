import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 90000,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173/thuyet-trinh-csdl/',
    browserName: 'chromium',
    launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] },
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4173 --strictPort --base /thuyet-trinh-csdl/',
    url: 'http://127.0.0.1:4173/thuyet-trinh-csdl/',
    reuseExistingServer: false,
    timeout: 120000,
  },
});
