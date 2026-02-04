# Security Fixes (Verified)

Last updated: February 4, 2026

This document lists security-related fixes and safeguards that are currently present in the codebase.

## Backend

- **Security headers middleware**: Enabled via `SecurityHeadersMiddleware` in `api/main.py`.
- **Rate limiting middleware**: Enforced with `RateLimitMiddleware` in `api/main.py`.
- **Global exception handler**: Returns a sanitized 500 response without stack traces.
- **CORS configuration**: Centralized via `settings.ALLOWED_ORIGINS` in `api/core/config.py`.

## Frontend

- **Map popup sanitization**: User-provided strings are sanitized before insertion in map popups in `web/src/components/connectivity-map.tsx`.
- **API base URL consistency**: Uses `NEXT_PUBLIC_API_URL` for backend access in the map and client.

## Notes

- For production, ensure `.env` is not committed and rotate any leaked secrets.
- Review CSP settings in `nginx.conf` if deployed behind Nginx.
