/**
 * SaaS Techify Mobile — Auth repository.
 *
 * Interface + mock implementation. Mock data lets the UI be built and tested
 * without backend routes. When the backend repo is available, swap the mock
 * for real ApiClient calls per AUTH_ENDPOINTS.
 */

import { ApiClient } from "@/lib/api/client";
import {
  LoginInput,
  LoginResponse,
  MeResponse,
  RegisterInput,
  OnboardInput,
  ChangePasswordInput,
  ForgotPasswordInput,
  VerifyOtpInput,
  ResetPasswordInput,
} from "./authTypes";
import { AUTH_ENDPOINTS } from "@/api/endpoints/auth";

export interface AuthRepository {
  login(input: LoginInput): Promise<LoginResponse>;
  register(input: RegisterInput): Promise<{ user: MeResponse }>;
  onboard(input: OnboardInput): Promise<{ user: MeResponse }>;
  logout(): Promise<void>;
  me(): Promise<MeResponse>;
  changePassword(input: ChangePasswordInput): Promise<void>;
  forgotPassword(input: ForgotPasswordInput): Promise<{ token: string }>;
  verifyOtp(input: VerifyOtpInput): Promise<void>;
  resetPassword(input: ResetPasswordInput): Promise<void>;
  refresh?(refreshToken: string): Promise<{ token: string }>;
}

/** Mock implementation — used until backend routes are confirmed. */
export class MockAuthRepository implements AuthRepository {
  private delayMs = 600;

  private async delay<T>(value: T): Promise<T> {
    return new Promise((resolve) => setTimeout(() => resolve(value), this.delayMs));
  }

  async login(input: LoginInput): Promise<LoginResponse> {
    // Mock: accept any email/password, return a demo technician (unassigned)
    // so the pending-approval flow can be exercised.
    await this.delay(undefined);
    const role = input.email.includes("admin") ? "admin" : "technician";
    return {
      token: "mock_token_" + Date.now(),
      user: {
        id: "user_1",
        name: "Demo User",
        email: input.email,
        role,
        tenantId: "tenant_techify",
        isAssigned: role === "technician" ? false : true,
        serviceCenterId: role === "technician" ? undefined : "sc_1",
      },
    };
  }

  async register(input: RegisterInput): Promise<{ user: MeResponse }> {
    await this.delay(undefined);
    return {
      user: {
        id: "user_new",
        name: input.name,
        email: input.email,
        role: input.role ?? "customer",
        tenantId: input.tenantId ?? "tenant_techify",
        isAssigned: false,
      },
    };
  }

  async onboard(input: OnboardInput): Promise<{ user: MeResponse }> {
    await this.delay(undefined);
    return {
      user: {
        id: "user_onboarded",
        name: input.name,
        email: input.email,
        role: input.role,
        tenantId: input.tenantId ?? "tenant_techify",
        isAssigned: false,
        serviceCenterId: input.serviceCenterId,
      },
    };
  }

  async logout(): Promise<void> {
    await this.delay(undefined);
  }

  async me(): Promise<MeResponse> {
    await this.delay(undefined);
    return {
      id: "user_1",
      name: "Demo User",
      email: "demo@example.com",
      role: "technician",
      tenantId: "tenant_techify",
      isAssigned: false,
    };
  }

  async changePassword(input: ChangePasswordInput): Promise<void> {
    await this.delay(undefined);
  }

  async forgotPassword(input: ForgotPasswordInput): Promise<{ token: string }> {
    await this.delay(undefined);
    return { token: "mock_reset_token" };
  }

  async verifyOtp(input: VerifyOtpInput): Promise<void> {
    await this.delay(undefined);
  }

  async resetPassword(input: ResetPasswordInput): Promise<void> {
    await this.delay(undefined);
  }
}

/** Real implementation backed by ApiClient. Swap in once routes confirmed. */
export class RealAuthRepository implements AuthRepository {
  constructor(private readonly client: ApiClient) {}

  async login(input: LoginInput): Promise<LoginResponse> {
    return this.client.post<LoginResponse>(AUTH_ENDPOINTS.login, input);
  }

  async register(input: RegisterInput): Promise<{ user: MeResponse }> {
    return this.client.post(AUTH_ENDPOINTS.register, input);
  }

  async onboard(input: OnboardInput): Promise<{ user: MeResponse }> {
    return this.client.post(AUTH_ENDPOINTS.onboard, input);
  }

  async logout(): Promise<void> {
    await this.client.post(AUTH_ENDPOINTS.logout);
  }

  async me(): Promise<MeResponse> {
    return this.client.get<MeResponse>(AUTH_ENDPOINTS.me);
  }

  async changePassword(input: ChangePasswordInput): Promise<void> {
    await this.client.post(AUTH_ENDPOINTS.changePassword, input);
  }

  async forgotPassword(input: ForgotPasswordInput): Promise<{ token: string }> {
    return this.client.post(AUTH_ENDPOINTS.forgotPassword, input);
  }

  async verifyOtp(input: VerifyOtpInput): Promise<void> {
    await this.client.post(AUTH_ENDPOINTS.verifyOtp, input);
  }

  async resetPassword(input: ResetPasswordInput): Promise<void> {
    await this.client.post(AUTH_ENDPOINTS.resetPassword, input);
  }
}
