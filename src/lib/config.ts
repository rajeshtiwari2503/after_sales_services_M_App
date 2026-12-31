/**
 * SaaS Techify Mobile — API configuration
 * All configuration comes from environment variables only. No secrets in the bundle.
 */

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";

export const API_HEADERS = {
  "x-client-platform": "mobile",
} as const;

export const SECURE_STORE_KEYS = {
  AUTH_TOKEN: "techify_auth_token",
} as const;

export const AUTH_TOKEN = SECURE_STORE_KEYS.AUTH_TOKEN;

export const DEEP_LINK_SCHEME = "techify";

export const POLL_INTERVAL_MS = 5000; // chat polling interval
export const IMAGE_MAX_DIMENSION = 1600; // px
export const IMAGE_QUALITY = 0.7;

export const ROLES = [
  "admin",
  "manager",
  "service_center",
  "technician",
  "customer",
  "support",
] as const;

export type Role = (typeof ROLES)[number];

export const ROUTE_GROUPS: Record<Role, string> = {
  admin: "(admin)",
  manager: "(brand)",
  service_center: "(service-center)",
  technician: "(technician)",
  customer: "(customer)",
  support: "(support)",
};

export const PENDING_APPROVAL_ROLES: Role[] = ["service_center", "technician"];

export function isPendingApprovalRole(role: Role): boolean {
  return PENDING_APPROVAL_ROLES.includes(role);
}
