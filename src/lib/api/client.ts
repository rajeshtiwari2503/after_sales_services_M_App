/**
 * SaaS Techify Mobile — Axios API client
 *
 * - Base URL from EXPO_PUBLIC_API_URL
 * - Always sends Authorization: Bearer <token> + x-client-platform: mobile
 * - Unwraps the { success, message, data } envelope
 * - Throws a typed ApiError on non-2xx / network failure
 * - 401 => session expired (handled by auth interceptor)
 * - Offline: network errors are captured for offline queue retry
 * Never logs tokens.
 */

import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios";
import * as SecureStore from "expo-secure-store";
import { NetInfo } from "react-native";
import { ApiError, isApiError, ApiEnvelope } from "./types";
import { API_BASE_URL, API_HEADERS, SECURE_STORE_KEYS } from "../config";
import { offlineQueue } from "../offlineQueue";

type TokenGetter = () => Promise<string | null>;

export interface ApiClientConfig {
  baseURL?: string;
  getToken: TokenGetter;
  onUnauthorized?: () => void;
  enableOfflineQueue?: boolean;
}

export class ApiClient {
  private readonly client: AxiosInstance;
  private readonly getToken: TokenGetter;
  private readonly onUnauthorized: () => void;
  private readonly enableOfflineQueue: boolean;
  private isOnline = true;

  constructor({ baseURL = API_BASE_URL, getToken, onUnauthorized = () => {}, enableOfflineQueue = true }: ApiClientConfig) {
    this.getToken = getToken;
    this.onUnauthorized = onUnauthorized;
    this.enableOfflineQueue = enableOfflineQueue;

    this.client = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
        ...API_HEADERS,
      },
      timeout: 30000,
    });

    this.client.interceptors.request.use(
      async (config: InternalAxiosRequestConfig) => {
        const token = await this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      (response) => {
        const data = response.data as ApiEnvelope;
        if (data && data.success === false) {
          return Promise.reject(
            new ApiError({
              status: response.status,
              success: false,
              message: data.message,
              errors: data.errors,
            })
          );
        }
        return response;
      },
      (error: AxiosError<ApiEnvelope>) => {
        if (!error.response) {
          this.isOnline = false;
          const networkError = new ApiError({
            status: 0,
            message: "Network error. Please check your internet connection.",
            isNetworkError: true,
          });
          // Queue for offline retry if not an OTP action
          if (this.enableOfflineQueue && error.config && !error.config.url?.includes("jobcard")) {
            void offlineQueue.enqueue({
              method: (error.config.method as any) ?? "GET",
              url: error.config.url ?? "",
              body: error.config.data,
              requiresNetwork: false,
            });
          }
          return Promise.reject(networkError);
        }

        const { status, data } = error.response;
        const apiError = this.toApiError(error, data);

        if (status === 401) {
          this.onUnauthorized();
        }

        return Promise.reject(apiError);
      }
    );

    NetInfo.addEventListener((state: any) => {
      this.isOnline = state.isConnected ?? true;
      if (this.isConnected) {
        void offlineQueue.processQueue();
      }
    });
  }

  get isConnected() {
    return this.isOnline;
  }

  private toApiError(error: AxiosError<ApiEnvelope>, data: ApiEnvelope | undefined): ApiError {
    const status = error.response?.status ?? 0;
    const message = data?.message ?? error.message ?? "Request failed";
    const errors = data?.errors;
    const retryAfter = error.response?.headers["retry-after"]
      ? parseInt(error.response.headers["retry-after"] as string, 10)
      : undefined;

    return new ApiError({
      status,
      success: data?.success ?? false,
      message,
      errors,
      isNetworkError: false,
      retryAfter: Number.isNaN(retryAfter ?? 0) ? undefined : retryAfter,
    });
  }

  async get<T = unknown>(url: string, config?: Parameters<AxiosInstance["get"]>[1]): Promise<T> {
    const response = await this.client.get<ApiEnvelope<T>>(url, config);
    return this.unwrap(response.data);
  }

  async post<T = unknown>(url: string, body?: unknown, config?: Parameters<AxiosInstance["post"]>[2]): Promise<T> {
    const response = await this.client.post<ApiEnvelope<T>>(url, body, config);
    return this.unwrap(response.data);
  }

  async put<T = unknown>(url: string, body?: unknown, config?: Parameters<AxiosInstance["put"]>[2]): Promise<T> {
    const response = await this.client.put<ApiEnvelope<T>>(url, body, config);
    return this.unwrap(response.data);
  }

  async patch<T = unknown>(url: string, body?: unknown, config?: Parameters<AxiosInstance["patch"]>[2]): Promise<T> {
    const response = await this.client.patch<ApiEnvelope<T>>(url, body, config);
    return this.unwrap(response.data);
  }

  async delete<T = unknown>(url: string, config?: Parameters<AxiosInstance["delete"]>[1]): Promise<T> {
    const response = await this.client.delete<ApiEnvelope<T>>(url, config);
    return this.unwrap(response.data);
  }

  async postForm<T = unknown>(
    url: string,
    formData: FormData,
    onUploadProgress?: (progress: { loaded: number; total: number }) => void,
    config?: Parameters<AxiosInstance["post"]>[2]
  ): Promise<T> {
    const response = await this.client.post<ApiEnvelope<T>>(url, formData, {
      ...config,
      headers: {
        ...(config?.headers ?? {}),
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: onUploadProgress
        ? (progressEvent) => {
            const loaded = progressEvent.loaded ?? 0;
            const total = progressEvent.total ?? 0;
            onUploadProgress({ loaded, total });
          }
        : undefined,
    });
    return this.unwrap(response.data);
  }

  private unwrap<T>(envelope: ApiEnvelope<T>): T {
    if (envelope.success === false) {
      throw new ApiError({
        status: 0,
        success: false,
        message: envelope.message,
        errors: envelope.errors,
      });
    }
    return envelope.data as T;
  }
}

export async function createApiClient(opts?: Partial<ApiClientConfig>): Promise<ApiClient> {
  return new ApiClient({
    getToken: async () => {
      try {
        return await SecureStore.getItemAsync(SECURE_STORE_KEYS.AUTH_TOKEN);
      } catch {
        return null;
      }
    },
    ...opts,
  });
}

export { isApiError };