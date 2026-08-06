import { ICacheService } from './icache.service';
import { NoOpCacheService } from './noop-cache.service';
import { RedisCacheService } from './redis-cache.service';
import { getRedisClient, isRedisReady } from './redis.client';

const noop = new NoOpCacheService();

/**
 * Resolves Redis vs no-op on every call so composition can be built
 * before `connectRedis()` runs during bootstrap.
 */
export class ResolvingCacheService implements ICacheService {
  private resolve(): ICacheService {
    const client = getRedisClient();
    if (isRedisReady() && client) {
      return new RedisCacheService(client);
    }
    return noop;
  }

  get<T>(key: string): Promise<T | null> {
    return this.resolve().get<T>(key);
  }

  set(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
    return this.resolve().set(key, value, ttlSeconds);
  }

  del(key: string): Promise<void> {
    return this.resolve().del(key);
  }

  delByPrefix(prefix: string): Promise<void> {
    return this.resolve().delByPrefix(prefix);
  }
}
