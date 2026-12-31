/**
 * SaaS Techify Mobile — API repository pattern base.
 *
 * Each feature module gets a repository interface + a real implementation backed
 * by ApiClient. When a backend endpoint is missing (see BACKEND_GAPS.md), the
 * repository returns mock data instead so the UI can be built and tested
 * without inventing endpoints.
 */

import { ApiClient, ApiError, PaginatedResponse, PaginationParams } from "./client";

export abstract class BaseRepository {
  protected readonly client: ApiClient;

  constructor(client: ApiClient) {
    this.client = client;
  }

  /** Build a paginated URL query string. */
  protected paginate(params: PaginationParams = {}): string {
    const search = new URLSearchParams();
    if (params.page) search.set("page", String(params.page));
    if (params.limit) search.set("limit", String(params.limit));
    const qs = search.toString();
    return qs ? `?${qs}` : "";
  }

  protected handleError(error: unknown): never {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError({ status: 0, message: "Unexpected error", isNetworkError: true });
  }
}

export interface RepositoryMock<T> {
  data: T;
  delay?: number;
}
