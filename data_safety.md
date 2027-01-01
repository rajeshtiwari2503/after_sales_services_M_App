# SaaS Techify Mobile — Data Safety Answers (Google Play Data Safety)

## Data Collected

### Collected by App

| Data Type | Collected | Shared | Purpose |
|-----------|-----------|--------|---------|
| Name | Yes | No | Account identification |
| Email Address | Yes | No | Account authentication |
| Phone Number | Yes | No | Contact and OTP delivery |
| Photos/Media | Yes | Yes\* | Ticket attachments, job photos |
| Files/Documents | Yes | Yes\* | Ticket attachments |
| Location | Yes\*\* | No | Technician job tracking |
| Device IDs | Yes | No | Push notifications, security |
| Payment Info | Yes | Yes\*\*\* | Wallet withdrawals, UPI payments |
| Contacts | No | No | — |
| Health | No | No | — |

\* Shared with service providers (S3/R2 storage)  
\*\* Technicians only, during active jobs  
\*\*\* Shared with Razorpay for payment processing

### Data Not Collected
- Contacts
- Health and fitness
- Messages (outside app chat)
- Financial info (outside wallet/payments)
- Location (customers; technicians only during active jobs)

## Data Usage

| Purpose | Description |
|---------|-------------|
| App Functionality | Provide core after-sales service features |
| Account Management | User registration, authentication, profile |
| Developer Communication | App updates, support notifications |
| Personalization | Role-based UI, language preference |
| Advertising | Not used for advertising |
| Analytics | App performance and crash reporting |

## Data Sharing

| Shared With | Purpose |
|-------------|---------|
| Razorpay | Payment processing |
| Expo/FCM | Push notifications |
| S3/R2 | File storage (photos, attachments) |
| Sentry | Error reporting (PII stripped) |
| Platform Participants | Limited info shared with same-tenant users |

## Data Deletion
Users can request account and data deletion by contacting privacy@saas_techify.com. Data is deleted within 30 days of request, except where retention is required by law.

## Data Security
- Encryption in transit (HTTPS/TLS 1.2+)
- Encrypted token storage (SecureStore/Keychain)
- Role-based access control
- Per-tenant data isolation
- OTP verification for sensitive actions

## Data Collection Scope
- Collected only during app use
- Location: foreground + background (technicians only, active jobs)
- No collection when app is closed

## Age Rating
4+

## Contact
privacy@saas_techify.com
