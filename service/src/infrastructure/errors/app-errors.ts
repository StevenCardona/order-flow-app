/**
 * Base application error mapped by the error-handler middleware to a JSON response.
 *
 * Use when throwing HTTP-mapped failures from use cases or middleware.
 * Prefer a specific subclass (`NotFoundError`, `ConflictError`, etc.) when the status/code is known.
 *
 * @param message - Client-facing message (this API typically uses Spanish runtime messages).
 * @param statusCode - HTTP status code (default 400).
 * @param code - Optional stable machine-readable code for clients.
 */
export class AppError extends Error {
  constructor(
    public readonly message: string,
    public readonly statusCode: number = 400,
    public readonly code?: string,
  ) {
    super(message);
    this.name = "AppError";
  }
}

/**
 * Thrown when authentication fails or credentials/token are missing or invalid.
 *
 * HTTP 401 · code `UNAUTHORIZED`.
 *
 * @param message - Override default: "Credenciales inválidas". Pass a specific reason when useful
 *   (e.g. missing Bearer token, expired JWT).
 *
 * Typical scenarios: login failure, `authenticate` middleware rejecting a request.
 */
export class UnauthorizedError extends AppError {
  constructor(message = "Credenciales inválidas") {
    super(message, 401, "UNAUTHORIZED");
  }
}

/**
 * Thrown when a password check fails (wrong current password, etc.).
 *
 * HTTP 401 · code `PASSWORD`.
 *
 * @param message - Override default: "Contraseña incorrecta".
 *
 * Note: defined for password-change / credential flows; not yet referenced elsewhere in the codebase.
 */
export class PasswordError extends AppError {
  constructor(message = "Contraseña incorrecta") {
    super(message, 401, "PASSWORD");
  }
}

/**
 * Thrown when the authenticated user lacks permission for the action.
 *
 * HTTP 403 · code `FORBIDDEN`.
 *
 * @param message - Override default: "No tienes permisos para esta acción".
 *
 * Typical scenarios: `authorize` middleware when `req.user.role` is not in the allowed list.
 */
export class ForbiddenError extends AppError {
  constructor(message = "No tienes permisos para esta acción") {
    super(message, 403, "FORBIDDEN");
  }
}

/**
 * Thrown when a requested resource does not exist.
 *
 * HTTP 404 · code `NOT_FOUND`.
 *
 * @param message - Override default: "Recurso no encontrado". Prefer a specific resource message
 *   (e.g. "No se encontró el rol.").
 *
 * Typical scenarios: get-by-id when repository returns null; referenced foreign keys missing on create.
 */
export class NotFoundError extends AppError {
  constructor(message = "Recurso no encontrado") {
    super(message, 404, "NOT_FOUND");
  }
}

/**
 * Thrown when the operation conflicts with current state (usually uniqueness).
 *
 * HTTP 409 · code `CONFLICT`.
 *
 * @param message - Override default: "El recurso ya existe". Prefer a field-specific message
 *   (e.g. "El email ya está en uso.").
 *
 * Typical scenarios: creating/updating with an email, username, document, or name already taken.
 */
export class ConflictError extends AppError {
  constructor(message = "El recurso ya existe") {
    super(message, 409, "CONFLICT");
  }
}
