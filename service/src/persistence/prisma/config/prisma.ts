import { PrismaPg } from '@prisma/adapter-pg';
import { DATABASE_URL, NODE_ENV } from '@/infrastructure/config/env.config';
import { PrismaClient } from '@/persistence/prisma/generated/prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const adapter = new PrismaPg({
  connectionString: DATABASE_URL,
});

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log:
      NODE_ENV === 'development'
        ? [
            { emit: 'event', level: 'query' },
            { emit: 'stdout', level: 'error' },
            { emit: 'stdout', level: 'warn' },
          ]
        : ['error'],
  });

if (NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;

  prisma.$on('query' as never, (e: any) => {
    console.log(`🔍 [Prisma Query] ${e.query}`);
    console.log(`   Params: ${e.params}`);
    console.log(`   ⏱️  Duration: ${e.duration}ms`);
  });
}
