/** Portable cache port used by use cases (Redis or no-op). */
export interface ICacheService {
  get<T>(key: string): Promise<T | null>;
  set(key: string, value: unknown, ttlSeconds?: number): Promise<void>;
  del(key: string): Promise<void>;
  /** Deletes keys that start with `prefix` (e.g. `orderflow:products:popular:`). */
  delByPrefix(prefix: string): Promise<void>;
}
