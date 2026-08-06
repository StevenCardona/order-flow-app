import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'src/persistence/prisma/',
  migrations: {
    path: 'src/persistence/prisma/migrations',
    seed: 'tsx src/infrastructure/scripts/seed.ts',
  },
  datasource: {
    url: env('DIRECT_URL'),
  },
});
