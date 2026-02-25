export class AppError extends Error {
  constructor({ message, status = null, code = null, cause = null } = {}) {
    super(message || "Error");
    this.name = "AppError";
    this.status = status;
    this.code = code;
    this.cause = cause;
  }
}

export function normalizeError(err) {
  if (!err) return new AppError({ message: "Error desconocido" });
  if (err instanceof AppError) return err;

  const status = typeof err?.status === "number" ? err.status : null;
  const message = err?.message || "Error inesperado";
  const code = err?.code || null;

  return new AppError({ message, status, code, cause: err });
}

export const isAuthError = (e) => normalizeError(e).status === 401;
export const isForbiddenError = (e) => normalizeError(e).status === 403;
export const isConflictError = (e) => normalizeError(e).status === 409;
export const isValidationError = (e) => normalizeError(e).status === 422;

export function isRetriableError(err) {
  const e = normalizeError(err);
  if ([401, 403, 409, 422].includes(e.status)) return false;
  if (e.status == null) return true;   // network/unknown
  if (e.status === 429) return true;
  if (e.status >= 500) return true;
  return false;
}

export function getRetryDelayMs(attemptIndex, err) {
  const e = normalizeError(err);
  const base = 400;
  const cap = 5000;
  const pow = Math.min(cap, base * Math.pow(2, attemptIndex));
  const jitter = Math.floor(Math.random() * 120);
  return (e.status === 429 ? pow + 400 : pow) + jitter;
}
