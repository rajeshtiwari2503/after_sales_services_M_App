# SaaS Techify Mobile — Maestro E2E Tests README

# E2E Test Suite (Maestro)

This directory contains Maestro end-to-end tests for the SaaS Techify mobile app.

## Prerequisites

1. Install Maestro: `curl -Ls https://get.maestro.mobile.dev | bash`
2. Start the backend API on `http://localhost:3000`
3. Start the Expo dev server: `npx expo start`
4. Install the app on an emulator/simulator

## Test Flows

| Test | File | Description |
|------|------|-------------|
| Login | `login.yaml` | Login with valid credentials, verify role-based routing |
| Create Ticket | `create_ticket.yaml` | Create a new ticket with category, product, fault, description, photo |
| Technician Job | `technician_job.yaml` | Full OTP job flow: claim → arrival OTP → work form → completion OTP → resolved |
| Chat | `chat.yaml` | Open chat, send message, mark as read |
| Forgot Password | `forgot_password.yaml` | 3-step reset: forgot → verify OTP → reset password |
| Withdrawal | `withdrawal.yaml` | SC operator requests wallet withdrawal |

## Running Tests

Run all tests:
```bash
maestro flow maestro/
```

Run a specific test:
```bash
maestro flow maestro/login.yaml
```

Run on a specific device:
```bash
maestro flow maestro/ --device emulator-5554
```

## Test Data

| Role | Email | Password |
|------|-------|----------|
| Customer | demo@example.com | demopassword123 |
| Technician | tech@example.com | techpassword123 |
| Service Center | sc@example.com | scpassword123 |

## Notes

- OTP actions are mocked in development. Use `123456` as the OTP value.
- Photo upload uses mock image selection in test environment.
- Backend must be running and accessible at the configured API URL.
