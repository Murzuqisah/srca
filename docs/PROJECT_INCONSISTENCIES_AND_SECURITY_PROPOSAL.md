# SRCA Project Inconsistencies and Security Improvement Proposal

Date: February 3, 2026
Scope: Repository state in `/home/anonymous_vi/Documents/srca` with focus on docs, scripts, backend, frontend, and deployment configuration.

This document lists concrete inconsistencies I found, then proposes a practical, security-focused improvement plan.

**Inconsistencies**

1. Two frontend apps exist with conflicting configs.
Root Next app at `app/`, `components/`, `next.config.mjs`, `package.json` plus a separate Next app in `web/`.
Docs and scripts primarily reference `web/`, but root files imply a second frontend.
Files: `app/`, `components/`, `next.config.mjs`, `package.json`, `web/`.

2. Frontend API base URL and port mismatch.
Frontend defaults to `http://localhost:8001` while docs and scripts advertise `http://localhost:8000`.
`test_main.py` runs on 8001, while scripts that start it print or check 8000.
Files: `web/src/lib/api-client.ts`, `api/test_main.py`, `dev.sh`, `start.sh`, `scripts/dev.sh`, `docs/README.md`, `README.md`.

3. Frontend API endpoints do not match the main FastAPI app.
Frontend calls `/locations`, `/connectivity`, `/analytics/summary`, `/ussd/report`, `/map/towers` which are not present in `api/main.py` routes.
Main API exposes `/connectivity/locations/`, `/connectivity/data/`, `/analytics/dashboard`, `/ussd/`, `/map/locations`, `/map/heatmap`, `/map/coverage/summary`.
Files: `web/src/lib/api-client.ts`, `api/main.py`, `api/routes/connectivity.py`, `api/routes/analytics.py`, `api/routes/map.py`, `api/routes/ussd.py`.

4. Documentation describes a different stack and architecture.
Docs claim MongoDB + Redis, React PWA, Kubernetes, and Next.js 15, while code uses Postgres or SQLite, Next.js 16, and Docker.
Files: `docs/ARCHITECTURE.md`, `docs/README.md`, `README.md`, `package.json`, `web/package.json`, `docker-compose.yml`.

5. Documentation and scripts reference non-existent or renamed files.
Examples include `populate_sample_data.py` and `init_db.py --reset` usage that do not exist as described.
Files: `docs/DEPLOYMENT.md`, `initialize_system.py`, `api/init_sample_data.py`, `api/migrations/seed_data.py`.

6. Alembic is documented but custom migration tooling is used.
Docs suggest `alembic revision` and `alembic upgrade head`, but the repo uses `api/migrations/migrate.py`.
Files: `docs/DEVELOPER.md`, `api/migrations/migrate.py`, `api/requirements.txt`.

7. `docs/SECURITY_FIXES.md` does not match actual code.
It claims fixes in `web/src/components/connectivity-map.tsx` that are not present in the file.
Files: `docs/SECURITY_FIXES.md`, `web/src/components/connectivity-map.tsx`.

8. Environment variable strategy is inconsistent and partially non-functional.
`web` expects `NEXT_PUBLIC_API_URL` but `.env` uses `REACT_APP_API_URL`.
Backend does not load `.env` by default because `env_file` is disabled and `load_dotenv` is not called in `main.py`.
Files: `.env`, `.env.example`, `web/src/lib/api-client.ts`, `api/core/config.py`, `api/main.py`.

9. Runtime artifacts are committed despite `.gitignore` entries.
`node_modules`, `venv`, `api/venv`, `.db` files, and `__pycache__` are in the repo.
Files: `node_modules/`, `venv/`, `api/venv/`, `api/srca.db`, `__pycache__/`, `.gitignore`.

10. CORS configuration diverges across entrypoints.
`api/main.py` hard-codes local origins, `main_modular.py` uses settings, `sqlite_main.py` allows `*`.
Files: `api/main.py`, `api/main_modular.py`, `api/sqlite_main.py`, `api/core/config.py`.

11. Authentication and data persistence mismatch documentation.
Docs now clarify that user storage is in-memory for local development and should be replaced with a database-backed implementation for production.
Files: `docs/README.md`, `README.md`, `api/services/user_service.py`, `api/models/user.py`.

12. Error handling returns `200` on failures in multiple places.
Resolved: the global exception handler returns `500` with a sanitized response and routes raise proper HTTP errors.
Files: `api/main.py`, `api/routes/auth.py`, `api/routes/map.py`.

13. Docker healthcheck for the API uses `curl` but the image does not install it.
Resolved by installing `curl` in the API Docker image.
Files: `api/Dockerfile`.

14. Nginx config references a `srca` user and a CSP with `unsafe-inline`.
Resolved by switching to the `nginx` user and tightening the CSP to remove inline scripts.
Files: `nginx.conf`, `docs/DEPLOYMENT.md`.

**Proposal: Improvement and Security Plan**

1. Choose a single source of truth for the frontend.
Pick `web/` or the root Next app, then remove or archive the other.
Update scripts and docs to reference only the chosen frontend.

2. Standardize the backend entrypoint and API contract.
Pick one server (`api/main.py` or `api/sqlite_main.py`) as the default.
Document it in `README.md`, and align all scripts (`dev.sh`, `start.sh`, `scripts/dev.sh`) to start the same entrypoint on port 8000.

3. Align frontend API calls with backend routes.
Option A: Update backend to provide the endpoints used by `web/src/lib/api-client.ts`.
Option B: Update the frontend client to call the existing backend routes.
Then update `docs/API_ROUTES.md` to match actual runtime behavior.

4. Fix environment variable loading and naming.
Backend: enable `pydantic-settings` `env_file` in development or explicitly call `load_dotenv()` in `main.py`.
Frontend: use `NEXT_PUBLIC_API_URL` consistently in `.env.example` and scripts.

5. Remove secrets from the repo and rotate exposed keys immediately.
Delete `.env` from version control, add `env/.env.local` pattern guidance, and rotate any real keys that were committed.

6. Remove runtime artifacts from version control.
Delete `node_modules/`, `venv/`, `api/venv/`, `api/srca.db`, and `__pycache__/` from git history going forward.
Keep `.gitignore` as the enforcement source.

7. Replace in-memory auth with database-backed storage.
Move `UserService` to SQLAlchemy-backed models and require admin creation through a secure bootstrap flow.
Enforce password complexity and require initial password change for any seeded admin.

8. Correct error handling semantics.
Return proper HTTP error codes for exceptions and remove the global handler that always returns 200.
Add a structured error format (e.g., `{"error": "...", "code": "...", "request_id": "..."}`).

9. Harden CORS and headers consistently.
Centralize CORS config in `api/core/config.py` and use it in all entrypoints.
Limit `allow_origins` to explicit domains and avoid `*` outside local dev.

10. Fix Docker and deployment configs.
Install `curl` or change API healthcheck to `wget` in `api/Dockerfile`.
Ensure `docker-compose.yml` and `nginx.conf` reflect the chosen runtime and correct user configuration.

11. Reconcile documentation with actual implementation.
Update `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`, and `docs/DEVELOPER.md` to reflect the real stack, scripts, and migration workflow.
Remove or update `docs/SECURITY_FIXES.md` to only list verified changes.

12. Add a security baseline checklist.
Include actions like key rotation, secrets scanning, dependency audit, and enabling SAST/DAST in CI.
Document a minimum production hardening guide with TLS, CSP, rate limiting, and logging.

If you want, I can turn this into a tracked remediation plan with owners and milestones, or implement the first round of fixes (environment loading, port alignment, and docs updates).
