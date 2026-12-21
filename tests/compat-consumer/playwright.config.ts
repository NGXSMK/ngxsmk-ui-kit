import { join } from 'node:path';
import { defineConfig } from '@playwright/test';

const consumer = process.env.COMPAT_CONSUMER_DIR;
if (!consumer) throw new Error('Set COMPAT_CONSUMER_DIR to the installed fixture');

export default defineConfig({
  testDir: '.',
  testMatch: 'compat.spec.ts',
  use: { baseURL: 'http://127.0.0.1:4301', trace: 'retain-on-failure' },
  webServer: {
    // Exercise the production bundle linked against the packed libraries.
    command: 'node ../../tools/scripts/serve-demo.mjs 4301',
    env: { NGXSMK_STATIC_ROOT: join(consumer, 'dist', 'quickstart', 'browser') },
    url: 'http://127.0.0.1:4301',
    timeout: 180000,
    reuseExistingServer: false,
  },
});
