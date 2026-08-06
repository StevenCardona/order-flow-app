import path from 'node:path';
import { config } from 'dotenv';

/** Load environment variables from the project-root `.env` file. */
config({ path: path.resolve(process.cwd(), '.env') });

/**
 * Reads a required environment variable or throws if it is missing/empty.
 *
 * @param name - Variable name as defined in `.env` / the process environment.
 * @returns The non-empty string value.
 */
function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

/** HTTP port the Express server listens on (default 5500). */
export const PORT = Number(process.env.PORT) || 5500;

/** Runtime environment label (e.g. development, production). Defaults to development. */
export const NODE_ENV = process.env.NODE_ENV || 'development';

/** Prisma / database connection string. Required. */
export const DATABASE_URL = requireEnv('DATABASE_URL');

/** Secret used to sign and verify JWT access tokens. Required. */
export const JWT_SECRET = requireEnv('JWT_SECRET');

/** JWT lifetime passed to jsonwebtoken (default `2d`). */
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '2d';

/**
 * Allowed CORS origin for the web frontend (Vite default: http://localhost:5173).
 * Wire this into Express CORS so browser clients from that origin can call the API.
 */
export const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

/**
 * Optional Redis connection URL. When empty/unset, the app uses a no-op cache
 * and continues without caching (reads go straight to the database).
 */
export const REDIS_URL = process.env.REDIS_URL?.trim() || '';

/** Prefix applied to all cache keys (default `orderflow:`). */
export const REDIS_KEY_PREFIX = process.env.REDIS_KEY_PREFIX || 'orderflow:';

/** Default TTL for cache entries in seconds (default 300). */
export const CACHE_DEFAULT_TTL_SECONDS = Number(process.env.CACHE_DEFAULT_TTL_SECONDS) || 300;

/**
 * TTL for popular-products cache entries in seconds.
 * Falls back to {@link CACHE_DEFAULT_TTL_SECONDS}.
 */
export const POPULAR_PRODUCTS_CACHE_TTL_SECONDS =
  Number(process.env.POPULAR_PRODUCTS_CACHE_TTL_SECONDS) || CACHE_DEFAULT_TTL_SECONDS;

/**
 * Store-wide IVA / tax percent applied to (subtotal - discount) when computing order totals.
 * Defaults to 19 (Colombia IVA).
 */
export const ORDER_TAX_PERCENT = Number(process.env.ORDER_TAX_PERCENT) || 19;

/**
 * Store-wide discount percent applied to the order subtotal (0 = no discount).
 * Future promo campaigns can raise this (e.g. 10, 20, 30) via `.env`.
 */
export const ORDER_DISCOUNT_PERCENT = Number(process.env.ORDER_DISCOUNT_PERCENT) || 0;