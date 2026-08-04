import path from 'node:path';
import { config } from 'dotenv';

config({ path: path.resolve(process.cwd(), '.env') });

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const PORT = Number(process.env.PORT) || 5500;
export const NODE_ENV = process.env.NODE_ENV || 'development';

export const DATABASE_URL = requireEnv('DATABASE_URL');
export const JWT_SECRET = requireEnv('JWT_SECRET');
export const JWT_EXPIRES_IN = requireEnv('JWT_EXPIRES_IN') || '1d';
export const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';
