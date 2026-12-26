# SupplyTrust AI — Greenfield

AI-powered Vendor Risk and Procurement Intelligence Platform (greenfield build, synthetic demo data).

Every vendor, document, risk decision and compliance action — visible, explainable, evidenced, auditable.

## Run locally
```bash
npm install
npm test        # deterministic domain tests (node --test)
npm run dev     # http://localhost:3000
npm run build && npm start
```
No environment variables or secrets are required for the demo. See `.env.example` for production variables.

## What is real vs simulated (honest classification)
- **Implemented:** deterministic risk engine (30/25/20/15/10, bands 85/70/50), mandatory documents by category, expiry processing with duplicate prevention and status downgrade, 12-question questionnaire with critical flags, bank-change freeze + segregation of duties, contract extraction with source sentences, Renewal Radar 90/60/30/overdue, evidence-required task closure, append-only audit log (application level), role permissions, reconciling analytics, F1–F10 demo scenarios with reset, server-side rule validation via `/api/action`.
- **Simulated:** the five AI agents (no AI provider connected; labelled in UI, replaceable integration layer), contract extraction (regex over supplied text), demo persona switcher (not production authentication).
- **Partially implemented:** persistence — seeded state + browser localStorage in this deployment; production PostgreSQL schema is in `db/schema.sql` but no hosted database is connected (no credentials provided for this build). Document upload records metadata only; production needs private object storage.
- **Not implemented:** production authentication, real AI provider, email/supplier notifications, payments.

## Data
Exactly 12 synthetic vendors, 40 documents, 6 contracts, 15 remediation tasks, fixed demo date 2026-12-26. No real bank details, certifications, customers or partnerships.

## Routes
`/ /features /security /architecture /presentation /pitchdeck /app /app/vendors /app/vendors/new /app/documents /app/questionnaire /app/contracts /app/renewals /app/tasks /app/analytics /demo-user /demo-admin /admin /data /audit` plus `/api/state`, `/api/action`.
