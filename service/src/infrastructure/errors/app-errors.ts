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

export class UnauthorizedError extends AppError {
  constructor(message = "Credenciales inválidas") {
    super(message, 401, "UNAUTHORIZED");
  }
}

export class PasswordError extends AppError {
  constructor(message = "Contraseña incorrecta") {
    super(message, 401, "PASSWORD");
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "No tienes permisos para esta acción") {
    super(message, 403, "FORBIDDEN");
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Recurso no encontrado") {
    super(message, 404, "NOT_FOUND");
  }
}

export class ConflictError extends AppError {
  constructor(message = "El recurso ya existe") {
    super(message, 409, "CONFLICT");
  }
}
