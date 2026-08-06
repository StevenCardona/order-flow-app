import { REDIS_KEY_PREFIX } from '@/infrastructure/config/env.config';

/**
 * Typed cache key factories. Always include {@link REDIS_KEY_PREFIX}
 * so invalidation by prefix stays consistent across environments.
 */
export const CacheKeys = {
  products: {
    popular: (limit: number) => `${REDIS_KEY_PREFIX}products:popular:${limit}`,
    popularPrefix: () => `${REDIS_KEY_PREFIX}products:popular:`,
  },
} as const;
