import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  fullyParallel: true,
  workers: 4,
  use: {
    actionTimeout: 8_000,
    baseURL: 'http://localhost:4173',
    // Most tests start after the state question. The state tests clear this.
    storageState: { cookies: [], origins: [{ origin: 'http://localhost:4173', localStorage: [{ name: 'wingman-state', value: 'skip' }] }] },
    viewport: { width: 390, height: 844 },
    permissions: ['camera', 'microphone', 'geolocation'],
    geolocation: { latitude: 45.5, longitude: -122.6 },
    launchOptions: { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] },
  },
  webServer: { command: 'npm run build && npm run preview', url: 'http://localhost:4173', reuseExistingServer: false },
})
