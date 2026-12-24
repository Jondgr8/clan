import { defineConfig } from '@playwright/test';

// Runs against the production build, using the installed Google Chrome.
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4173',
    channel: 'chrome',
    // A returning user, whose Education Tribe has Clans of every kind. new-user.spec.ts starts with nothing saved.
    storageState: {
      cookies: [],
      origins: [
        {
          origin: 'http://localhost:4173',
          localStorage: [{ name: 'tribe:v1:joined-tribes', value: '["education","government","faith"]' }],
        },
      ],
    },
  },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
