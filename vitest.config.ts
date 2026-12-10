import { defineConfig } from 'vitest/config';
import { cloudflareTest } from '@cloudflare/vitest-plugin';

export default defineConfig({
  plugins: [
    cloudflareTest({
      main: './worker/index.ts',
      miniflare: {
        compatibilityDate: '2025-09-06',
        d1Databases: ['DB'],
      },
    }),
  ],
  test: {
    include: ['test/api/**/*.test.ts'],
  },
});
