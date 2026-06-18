import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.resolve(import.meta.dirname, '.env') });

export default defineConfig({
  workers: 1,
  webServer: {
    command: 'npm run build && npm run preview',
    port: 4173,
    timeout: 120 * 1000
  },
  testDir: 'e2e',
  fullyParallel: true,
  use: {
    baseURL: "http://localhost:4173"
  },
});
