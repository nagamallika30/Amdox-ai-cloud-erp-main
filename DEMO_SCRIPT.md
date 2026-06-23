# Amdox ERP: 5-Minute Reviewer Demo Script

Use this flow for a fast submission demo focused on what is implemented today.

## 0:00 - 1:00: Executive Dashboard

1. Open the Next.js web app and land on the admin executive dashboard.
2. Highlight the KPI grid, finance health summary, BI charts, and operational trend panels.
3. Point out that some dashboard panels are starter analytics while core finance, payroll-run, forecasting, and copilot flows are wired through API/service code.

## 1:00 - 2:00: ERP Copilot

1. Use the **Amdox ERP Copilot** panel on the executive dashboard.
2. Ask: `Inventory risk?`
3. Show that the copilot returns a concise answer, confidence score, and recommended actions.
4. Explain that the backend `/copilot/ask` endpoint uses OpenAI when `OPENAI_API_KEY` is configured, with a deterministic ERP rules engine fallback for demos.

## 2:00 - 3:00: Finance Ledger Integrity

1. Open the finance module or API code path.
2. Show that journal entries are validated for double-entry balance before persistence.
3. Mention that the ledger endpoint now reads accounts and journal lines through Prisma instead of returning a mock status.

## 3:00 - 4:00: HR Payroll Run

1. Open the HR/payroll workflow.
2. Explain that payroll run creation persists a `PayrollRun` record with tenant and user context.
3. Highlight this as a starter implementation ready for payslip generation, batch status, and exception handling expansion.

## 4:00 - 5:00: Forecasting and Readiness

1. Show the FastAPI forecasting service.
2. Explain that forecasts are generated from submitted history using Prophet when available and linear regression fallback otherwise.
3. Close with the production-readiness checklist: replace remaining starter dashboard data, persist forecasting models outside process memory, add full integration tests, and capture real deployment screenshots/video.

## Submission Notes

- Position the project as a strong implementation prototype, not a finished production ERP.
- Emphasize the visible copilot, real Prisma-backed finance/payroll improvements, and practical forecasting baseline.
- Be transparent that some modules are starter implementations and need hardening before production.
