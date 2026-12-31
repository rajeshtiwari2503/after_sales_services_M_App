# Backend Gaps — SaaS Techify Mobile

Endpoints/fields the mobile app needs. Section 3 items are now RESOLVED in the
backend repo at `H:\SaaS_Techify\after-sales-services`.

## Section 3 — RESOLVED

| # | Endpoint | Method | Status | Notes |
|---|----------|--------|--------|-------|
| 1 | `/api/notifications/device-token` | POST/DELETE | DONE | Created at `app/api/notifications/device-token/route.ts`. Stores in `User.deviceTokens[]`, deduped. Logout clears tokens. |
| 2 | `/api/app/config` | GET | DONE | Created at `app/api/app/config/route.ts`. Returns `{ minVersion, latestVersion, maintenance, supportPhone }` from env vars. |
| 3 | `/api/auth/refresh` | POST | SKIPPED | Not implemented yet — mobile treats 401 as "session expired → login" per prompt section 3.3. |
| 4 | `/api/tracking/update-location` | POST | DONE | Added auth (technician only), identity from JWT (technicianId, tenantId from token, not body). |

Other changes made to backend:
- `models/User.ts`: Added `deviceTokens: [String]` field.
- `app/api/auth/logout/route.ts`: Clears `deviceTokens` on logout.

## Future gaps (if any)

Any additional endpoints/fields the mobile app needs that are not present in the
backend should be logged here with endpoint, method, payload, and why. Implement
behind a repository interface with a mock until the backend route is added.
