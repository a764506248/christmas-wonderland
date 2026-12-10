import { defineWorkersConfig } from '@cloudflare/vitest-pool-workers/config';

export default defineWorkersConfig({
  test: {
    include: ['test/api/**/*.test.ts'],
    poolOptions: {
      workers: {
        main: './worker/index.ts',
        isolatedStorage: false,
        miniflare: {
          compatibilityDate: '2025-09-06',
          d1Databases: ['DB'],
        },
      },
    },
  },
});
