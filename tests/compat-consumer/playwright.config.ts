import { defineConfig } from '@playwright/test';

const consumer = process.env.COMPAT_CONSUMER_DIR;
if (!consumer) throw new Error('Set COMPAT_CONSUMER_DIR to the installed fixture');

export default defineConfig({ testDir: '.', testMatch: 'compat.spec.ts', use: { channel: 'chrome', baseURL: 'http://127.0.0.1:4301' }, webServer: { command: 'npx ng serve --host 127.0.0.1 --port 4301', cwd: consumer, url: 'http://127.0.0.1:4301', timeout: 180000, reuseExistingServer: false } });