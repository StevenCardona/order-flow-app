import { ICacheService } from './icache.service';
import { ResolvingCacheService } from './resolving-cache.service';

export type { ICacheService } from './icache.service';
export { CacheKeys } from './cache.keys';
export { NoOpCacheService } from './noop-cache.service';
export { RedisCacheService } from './redis-cache.service';
export { ResolvingCacheService } from './resolving-cache.service';
export {
  connectRedis,
  disconnectRedis,
  getRedisClient,
  isRedisReady,
} from './redis.client';

/**
 * Returns a cache facade that uses Redis when connected, otherwise no-op.
 * Safe to construct from composition before `connectRedis()` during bootstrap.
 */
export function createCacheService(): ICacheService {
  return new ResolvingCacheService();
}
