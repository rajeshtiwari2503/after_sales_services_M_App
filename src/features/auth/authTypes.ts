/**
 * SaaS Techify Mobile — Auth DTOs (placeholders pending backend route shapes).
 *
 * These types match the prompt's documented contract:
 *   login: POST { email, password } + x-client-platform: mobile
 *     -> { token, user { id, name, email, role, tenantId, isAssigned, serviceCenterId? } }
 * All other routes are GAPs until the backend repo is read.
 */

export interface LoginInput {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    tenantId: string;
    isAssigned: boolean;
    serviceCenterId?: string;
  };
}

export interface MeResponse {
  id: string;
  name: string;
  email: string;
  role: string;
  tenantId: string;
  isAssigned: boolean;
  serviceCenterId?: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role?: string;
  tenantId?: string;
}

export interface OnboardInput {
  name: string;
  email: string;
  role: string;
  tenantId?: string;
  serviceCenterId?: string;
}

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}

export interface ForgotPasswordInput {
  email: string;
}

export interface VerifyOtpInput {
  token: string;
  otp: string;
}

export interface ResetPasswordInput {
  token: string;
  otp: string;
  password: string;
  confirmPassword: string;
}
