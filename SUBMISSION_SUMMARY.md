# Submission Summary

## Recent Improvements

- Added a visible **Amdox ERP Copilot** panel on the executive dashboard.
- Added backend `POST /api/v1/copilot/ask` endpoint.
- Copilot uses OpenAI when `OPENAI_API_KEY` is configured and falls back to an ERP rules engine for demos.
- Replaced mock finance ledger response with Prisma-backed ledger aggregation.
- Replaced mock payroll-run response with persisted `PayrollRun` creation.
- Updated forecasting service to forecast from submitted history using Prophet when available, with linear-regression fallback.
- Made frontend demo fixtures opt-in with `NEXT_PUBLIC_ENABLE_DEMO_MOCKS=true`.
- Updated README, app metadata, and demo script for a more accurate submission story.

## Honest Positioning

This is a strong ERP implementation prototype. It includes real module structure, Prisma schema, backend services, dashboard UI, AI/copilot integration path, and deployment assets. It is not yet a fully production-hardened ERP.

## Best Demo Flow

1. Open executive dashboard.
2. Show Amdox ERP Copilot and ask `Inventory risk?`.
3. Show finance ledger and double-entry validation code path.
4. Show HR payroll-run persistence code path.
5. Show FastAPI forecasting service.
6. Mention remaining production-readiness work: full API coverage, integration tests, model persistence, screenshots/video from deployed app.
