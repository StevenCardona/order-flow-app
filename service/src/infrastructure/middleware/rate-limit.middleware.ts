import rateLimit from 'express-rate-limit';

const tooManyRequestsMessage = 'Demasiadas solicitudes. Intenta de nuevo más tarde.';

export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: tooManyRequestsMessage },
});

export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: tooManyRequestsMessage },
});
