import rateLimit from 'express-rate-limit';

const tooManyRequestsMessage = 'Demasiadas solicitudes. Intenta de nuevo más tarde.';

/**
 * General API rate limiter: max 100 requests per 15 minutes per IP.
 * Apply under `/api/` (or equivalent) to blunt abuse without blocking normal UI traffic.
 */
export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: tooManyRequestsMessage },
});

/**
 * Stricter limiter for login: max 10 attempts per 15 minutes per IP.
 * Mount only on the login route to reduce credential stuffing.
 */
export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: tooManyRequestsMessage },
});
