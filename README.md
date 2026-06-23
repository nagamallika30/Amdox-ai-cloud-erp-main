# Amdox AI Cloud ERP

Amdox AI Cloud ERP is a multi-tenant ERP prototype built with Next.js, NestJS, Prisma, PostgreSQL, Redis, and a Python FastAPI forecasting service. The project demonstrates finance, HR, supply-chain, audit, and BI workflows with a real backend structure, database schema, and containerized deployment assets.

This repository should be evaluated as an implementation prototype, not as a finished production ERP.

## What Works

- Multi-app workspace with `apps/web`, `apps/api`, and Python forecasting services.
- Prisma schema for finance, HR, audit, projects, supply-chain, and tenant-aware entities.
- NestJS modules for auth, finance, HR, audit, BI, forecasting, projects, supply chain, notifications, and ERP copilot assistance.
- Finance journal-entry posting validates double-entry balance before persistence.
- Finance ledger API reads account and journal-line data from Prisma.
- HR payroll-run API creates a persisted `PayrollRun` record.
- Forecasting service accepts historical demand data and returns deterministic forecasts using Prophet when available, with a linear-regression fallback.
- Amdox ERP Copilot is visible on the executive dashboard and can use `OPENAI_API_KEY` when configured, with a built-in ERP rules engine fallback for demos.
- Optional frontend demo fixtures can be enabled for UI walkthroughs.
- Docker, Kubernetes, Helm, and ArgoCD manifests are included as deployment starting points.

## Current Limitations

- Several dashboard views still use static starter data while the main API-backed workflows are being expanded.
- Demo fixtures are not enabled by default; set `NEXT_PUBLIC_ENABLE_DEMO_MOCKS=true` only for walkthrough mode.
- The forecasting service is a practical baseline, not a full MLOps pipeline with persisted models, feature stores, drift monitoring, or retraining jobs.
- Copilot responses use OpenAI when configured; without a key, the app uses deterministic ERP triage rules.
- Some module APIs are partial and need end-to-end hardening before production use.
- Deployment manifests are starter infrastructure and require environment-specific review.
- Real screenshots and demo video should be captured from the deployed app for final presentation.

## Services

- `apps/web`: Next.js dashboard UI.
- `apps/api`: NestJS API with Prisma persistence.
- `apps/api/src/modules/copilot`: ERP copilot endpoint with optional OpenAI integration.
- `services/ai-forecasting`: FastAPI demand forecasting service.
- `apps/ml-service`: Additional ML service scaffold.
- `packages/db`, `packages/types`, `packages/utils`: Shared workspace packages.
- `infra`: Docker, Kubernetes, Helm, Terraform, and ArgoCD assets.

## Local Development

Install dependencies:

```bash
pnpm install
```

Run all apps through Turborepo:

```bash
pnpm dev
```

Run the API tests:

```bash
pnpm --filter api test
```

Run the web app:

```bash
pnpm --filter amdox-web dev
```

Run the forecasting service directly:

```bash
cd services/ai-forecasting
python -m uvicorn main:app --reload --port 8000
```

## Demo Fixtures

The web transport calls the live API by default. To enable fixture data for a UI-only demo:

```bash
NEXT_PUBLIC_ENABLE_DEMO_MOCKS=true
```

Use this only for demonstrations where backend coverage is intentionally not part of the flow.

## ERP Copilot

The executive dashboard includes a copilot panel for finance, HR, audit, supply-chain, and forecasting questions.

To enable OpenAI-backed answers:

```bash
OPENAI_API_KEY=your_key
OPENAI_MODEL=gpt-4o-mini
```

If no key is configured, the app still returns deterministic ERP triage guidance from the backend rules engine and browser fallback.

## Documentation

- [Architecture](./ARCHITECTURE.md)
- [Demo Script](./DEMO_SCRIPT.md)
- [Executive Technical Report](./Amdox%20AI%20Cloud%20ERP_%20Executive%20Technical%20Report)

## Production Readiness Checklist

- Replace remaining starter dashboard data with fully API-backed flows.
- Expand the copilot with tenant-aware retrieval over ledger, payroll, inventory, and audit records.
- Persist forecasting models or baselines outside process memory.
- Add integration tests for finance, HR payroll, forecasting, and supply-chain flows.
- Capture real screenshots and a short demo video after deployment.
- Review auth, tenant isolation, secrets, observability, and infrastructure manifests before any production deployment.
