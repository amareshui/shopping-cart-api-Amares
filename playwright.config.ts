import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './playwright/tests',
  outputDir: './test-results',
  forbidOnly: !!process.env.CI,
  workers: 4, // ระบบปลายทางเป็นของส่วนกลาง จึงจำกัดจำนวน request ที่ยิงพร้อมกัน
  timeout: 30_000,
  reporter: [['list'], ['html', { outputFolder: 'reports/playwright', open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://shopping.sck.co.th',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'regression', testIgnore: /defects\.spec\.ts/ },
    { name: 'defects', testMatch: /defects\.spec\.ts/ },
  ],
})
