import { ICacheService } from './icache.service';

/** Always-miss cache used when Redis is unavailable. */
export class NoOpCacheService implements ICacheService {
  async get<T>(_key: string): Promise<T | null> {
    return null;
  }

  async set(_key: string, _value: unknown, _ttlSeconds?: number): Promise<void> {
    // no-op
  }

  async del(_key: string): Promise<void> {
    // no-op
  }

  async delByPrefix(_prefix: string): Promise<void> {
    // no-op
  }
}
