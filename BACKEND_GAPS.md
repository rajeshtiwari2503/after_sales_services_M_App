# Backend Gaps — SaaS Techify Mobile

Endpoints/fields the mobile app needs that are NOT present in the backend repo
`after-sales-services-main`. Each entry is implemented behind a repository
interface with a mock until the backend route is added.

| # | Endpoint | Method | Payload (mobile needs) | Why | Status |
|---|----------|--------|------------------------|-----|--------|
| 1 | `/api/notifications/device-token` | POST | `{ token, platform: "ios"\|"android" }` | Store device push token for Expo/FCM pushes (ticket assigned, status change, chat, OTP, SLA) | PENDING (section 3.1) |
| 2 | `/api/notifications/device-token` | DELETE | `{ token }` | Remove token on logout | PENDING (section 3.1) |
| 3 | `/api/app/config` | GET | — | `{ minVersion, latestVersion, maintenance, supportPhone }` for forced-update screen | PENDING (section 3.2) |
| 4 | `/api/auth/refresh` | POST | `{ refreshToken }` | Optional refresh-token flow; until then 401 → login | PENDING (section 3.3) |
| 5 | `/api/tracking/update-location` | POST | `{ lat, lng, accuracy }` (identity from JWT) | Technician live location while job active | PENDING (section 3.4) |

Resolution: after each backend route is added, delete the row and switch the
repository from mock to the real client call. Do NOT invent endpoints.
