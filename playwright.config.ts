/* Browser tests: npm run test:browser builds the game and checks exactly this build. */
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/browser',
  fullyParallel: true,
  /* More than two do not make the runner of the CI any faster, it splits the tests between two jobs instead */
  workers: process.env.CI ? 2 : 4,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  /* On GitHub, the results are also on the page of the run. */
  reporter: process.env.CI ? [['list'], ['github'], ['./tests/browser/summary.ts']] : 'list',
  use: {
    baseURL: 'http://localhost:4173/',
    locale: 'de-DE',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  webServer: [
    {
      command: 'npm run preview -- --port 4173 --strictPort',
      url: 'http://localhost:4173/',
      reuseExistingServer: !process.env.CI,
    },
    /* The room server from the same build */
    {
      command: 'node dist-server/rooms.mjs',
      url: 'http://127.0.0.1:18431/room',
      reuseExistingServer: !process.env.CI,
    },
  ],
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    /* narrower than the real device, because that is where texts stop fitting first */
    { name: 'phone', use: { ...devices['Pixel 7'], viewport: { width: 360, height: 740 } } },
  ],
});
