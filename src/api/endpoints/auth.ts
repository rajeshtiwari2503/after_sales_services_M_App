/**
 * SaaS Techify Mobile — Auth endpoint paths.
 *
 * NOTE: Backend repo `after-sales-services-main` is not present in this
 * workspace, so exact request/response shapes could not be read. Every path
 * below is a GAP — logged in BACKEND_GAPS.md — and the repository returns
 * mock data until the real route is confirmed.
 *
 * Once the backend repo is available, read:
 *   app/api/auth/login/route.ts, register, onboard, logout, me,
 *   change-password, forgot-password, verify-otp, reset-password
 * and replace the mock implementations with real client calls.
 */

export const AUTH_ENDPOINTS = {
  login: "/api/auth/login",
  register: "/api/auth/register",
  onboard: "/api/auth/onboard",
  logout: "/api/auth/logout",
  me: "/api/auth/me",
  changePassword: "/api/auth/change-password",
  forgotPassword: "/api/auth/forgot-password",
  verifyOtp: "/api/auth/verify-otp",
  resetPassword: "/api/auth/reset-password",
  refresh: "/api/auth/refresh", // GAP: optional, section 3.3
} as const;
