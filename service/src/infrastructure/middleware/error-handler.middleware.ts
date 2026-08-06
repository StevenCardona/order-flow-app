import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/app-errors';

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      code: err.code,
    });
  }

  // Error no controlado: no exponemos el mensaje real al cliente
  console.error('[Unhandled Error]', err);
  return res.status(500).json({
    success: false,
    message: 'Error interno del servidor.',
  });
}
