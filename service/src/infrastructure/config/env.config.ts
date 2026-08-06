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
