import Redis from 'ioredis';
import { REDIS_URL } from '@/infrastructure/config/env.config';

let redisClient: Redis | null = null;
let ready = false;

/** Returns true when a live Redis connection is available. */
export function isRedisReady(): boolean {
  return ready && redisClient !== null;
}

/** Returns the shared Redis client, or null when not connected. */
export function getRedisClient(): Redis | null {
  return redisClient;
}

/**
 * Attempts to connect to Redis using `REDIS_URL`.
 * Missing URL or connection failure is non-fatal: logs a warning and leaves the app without cache.
 */
export async function connectRedis(): Promise<boolean> {
  if (!REDIS_URL) {
    console.warn('⚠️  REDIS_URL not set — cache disabled (using no-op)');
    return false;
  }

  if (redisClient && ready) {
    return true;
  }

  try {
    const client = new Redis(REDIS_URL, {
      maxRetriesPerRequest: 1,
      enableReadyCheck: true,
      lazyConnect: true,
      retryStrategy(times) {
        if (times > 3) {
          return null;
        }
        return Math.min(times * 200, 1000);
      },
    });

    client.on('error', (err) => {
      ready = false;
      console.warn('⚠️  Redis error:', err.message);
    });

    client.on('ready', () => {
      ready = true;
    });

    client.on('end', () => {
      ready = false;
    });

    await client.connect();
    redisClient = client;
    ready = true;
    console.log('✅ Redis connection established');
    return true;
  } catch (error) {
    ready = false;
    redisClient = null;
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`⚠️  Could not connect to Redis — cache disabled: ${message}`);
    return false;
  }
}

/** Gracefully closes the Redis connection if open. */
export async function disconnectRedis(): Promise<void> {
  if (!redisClient) {
    return;
  }

  try {
    await redisClient.quit();
  } catch {
    redisClient.disconnect();
  } finally {
    redisClient = null;
    ready = false;
  }
}
