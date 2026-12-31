/**
 * SaaS Techify Mobile — API error types
 * All backend responses use an envelope:
 *   success: { success: true; message; data }
 *   error:   { success: false; message; errors? }
 */

export class ApiError extends Error {
  public readonly status: number;
  public readonly success: boolean;
  public readonly message: string;
  public readonly errors: Record<string, string[]> | undefined;
  public readonly isNetworkError: boolean;
  public readonly retryAfter?: number;

  constructor({
    status = 0,
    success = false,
    message = "An unexpected error occurred",
    errors,
    isNetworkError = false,
    retryAfter,
  }: {
    status?: number;
    success?: boolean;
    message?: string;
    errors?: Record<string, string[]>;
    isNetworkError?: boolean;
    retryAfter?: number;
  }) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.success = success;
    this.message = message;
    this.errors = errors;
    this.isNetworkError = isNetworkError;
    this.retryAfter = retryAfter;
  }

  public get fieldErrors(): Record<string, string[]> {
    return this.errors ?? {};
  }

  public getFirstError(field?: string): string | undefined {
    if (field && this.errors?.[field]) {
      return this.errors[field][0];
    }
    return this.message;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export interface ApiEnvelope<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}
