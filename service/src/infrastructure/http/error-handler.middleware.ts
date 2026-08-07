import { Request, Response, NextFunction } from 'express';
import { AppError } from '@/infrastructure/errors';

/**
 * Central Express error middleware.
 *
 * - {@link AppError} (and subclasses) → JSON `{ success, message, code }` with the error's statusCode.
 * - Any other error → 500 with a generic message; the real error is logged server-side only.
 *
 * Register last in the middleware chain so unhandled controller/use-case errors are caught.
 */
export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      code: err.code,
    });
  }

  // Unhandled error: do not expose the internal message to the client.
  console.error('[Unhandled Error]', err);
  return res.status(500).json({
    success: false,
    message: 'Error interno del servidor.',
  });
}
