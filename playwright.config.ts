import { defineConfig } from '@playwright/test';

const origin = 'http://127.0.0.1:4321';
const devOrigin = 'http://127.0.0.1:4322';
const browsers = ['chromium', 'firefox', 'webkit'] as const;
const viewports = [
  { width: 360, height: 740 },
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
  { width: 1536, height: 864 },
];

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  // Concurrent browser startup can stall axe page creation on Windows.
  workers: process.platform === 'win32' ? 1 : 3,
  use: { baseURL: origin, trace: 'retain-on-failure', reducedMotion: 'reduce' },
  projects: [
    ...browsers.flatMap((browserName) =>
      viewports.map((viewport) => ({
        name: `${browserName}-${viewport.width}`,
        testIgnore: [
          '**/style-guide.spec.ts',
          '**/live.spec.ts',
          '**/redesign.spec.ts',
        ],
        use: { browserName, viewport },
      })),
    ),
    {
      name: 'redesign',
      testMatch: '**/redesign.spec.ts',
      use: {
        browserName: 'chromium',
        viewport: { width: 1440, height: 900 },
      },
    },
    ...viewports
      .filter(({ width }) => width === 360 || width === 1280)
      .map((viewport) => ({
        name: `style-guide-${viewport.width}`,
        testMatch: '**/style-guide.spec.ts',
        use: { browserName: 'chromium' as const, viewport, baseURL: devOrigin },
      })),
  ],
  webServer: [
    { command: 'npm run preview -- --host 127.0.0.1 --port 4321', url: origin },
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 4322',
      url: `${devOrigin}/style-guide/`,
      reuseExistingServer: !process.env.CI,
    },
  ],
});
