# Amdox AI Cloud ERP - Internship Project

## Internship Context

This project was developed as part of a 3-month internship. The current submission represents the first-month implementation of a cloud-based ERP prototype with AI-assisted business workflows.

## Project Overview

Amdox AI Cloud ERP is a multi-tenant enterprise resource planning prototype. It includes a Next.js dashboard, NestJS backend APIs, Prisma database schema, PostgreSQL/Redis support, and a Python FastAPI forecasting service.

## Major Modules

- Executive dashboard for business KPIs
- Finance workflows including ledger and journal-entry structure
- HR and payroll workflow screens
- Supply-chain and inventory workflow screens
- Audit and compliance service structure
- AI ERP copilot with fallback demo responses
- Forecasting service for demand prediction
- Docker and infrastructure starter files

## Technology Stack

- Frontend: Next.js, React, Tailwind CSS
- Backend: NestJS, TypeScript
- Database: PostgreSQL with Prisma ORM
- Cache/Queue: Redis
- AI/ML Service: Python FastAPI
- Tooling: pnpm, Turborepo, Docker

## How To Run Frontend Demo

```cmd
cd "C:\Users\USER\Downloads\Amdox-ai-cloud-erp-main (1)\Amdox-ai-cloud-erp-main\apps\web"
set NEXT_PUBLIC_ENABLE_DEMO_MOCKS=true
node_modules\.bin\next dev -p 3007
```

Open:

```text
http://localhost:3007/admin/dashboard
```

## Notes

This is an internship prototype, not a production-ready ERP. Some dashboards still use demo/static data, and backend integration requires database and service configuration.

## Submission Files

The repository includes the source code and the overall project zip file:

```text
Amdox-ai-cloud-erp-main.zip
```
