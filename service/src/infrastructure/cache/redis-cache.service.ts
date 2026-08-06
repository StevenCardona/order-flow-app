import type Redis from 'ioredis';
import { CACHE_DEFAULT_TTL_SECONDS } from '@/infrastructure/config/env.config';
import { ICacheService } from './icache.service';

/**
 * Redis-backed {@link ICacheService}. Cache failures are swallowed so callers
 * always fall through to the database instead of failing the request.
 */
export class RedisCacheService implements ICacheService {
  constructor(private readonly client: Redis) {}

  async get<T>(key: string): Promise<T | null> {
    try {
      const raw = await this.client.get(key);
      if (raw === null) {
        return null;
      }
      return JSON.parse(raw) as T;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`⚠️  Cache get failed for "${key}": ${message}`);
      return null;
    }
  }

  async set(key: string, value: unknown, ttlSeconds = CACHE_DEFAULT_TTL_SECONDS): Promise<void> {
    try {
      const payload = JSON.stringify(value);
      await this.client.set(key, payload, 'EX', ttlSeconds);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`⚠️  Cache set failed for "${key}": ${message}`);
    }
  }

  async del(key: string): Promise<void> {
    try {
      await this.client.del(key);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`⚠️  Cache del failed for "${key}": ${message}`);
    }
  }

  async delByPrefix(prefix: string): Promise<void> {
    try {
      const pattern = `${prefix}*`;
      let cursor = '0';

      do {
        const [nextCursor, keys] = await this.client.scan(cursor, 'MATCH', pattern, 'COUNT', 100);
        cursor = nextCursor;
        if (keys.length > 0) {
          await this.client.del(...keys);
        }
      } while (cursor !== '0');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`⚠️  Cache delByPrefix failed for "${prefix}": ${message}`);
    }
  }
}
