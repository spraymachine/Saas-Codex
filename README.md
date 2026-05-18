# Studio Set Go - Milestone 1

Fresh implementation for `StudioSetGo_SOW_v1.0`: Lite Foundation + Daily Operations.

## What Is Built

- Owner and instructor role boundary with demo login.
- Six-step guided setup.
- Programs and batches with enrollment model and fee-cycle fields.
- Smart Paste Import preview with duplicate phone, invalid phone, and missing fee warnings.
- Customer / Client management with filters, coverage periods, next due dates, renewal status, and fee status.
- Owner dashboard with KPI cards, today's actions, studio health, recent activity, and quick actions.
- UPI/QR settings surface.
- Supabase M1 schema with `plan_tier` and nullable `branch_id` on Batch, Instructor, and Event foundation tables.
- Growth API guard returning `403` for Lite accounts.

## Run Locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

Demo role links:

- Owner: `http://localhost:3000/api/demo-session?role=owner`
- Instructor: `http://localhost:3000/api/demo-session?role=instructor`

## Environment

Copy `.env.example` to `.env.local` and fill Supabase values when the real project exists:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Without Supabase keys, the app runs in local demo mode.

## Supabase

Migration:

```bash
supabase start
supabase db reset
```

Schema file:

```text
supabase/migrations/001_m1_foundation.sql
```

## Verification

```bash
pnpm lint
pnpm test
pnpm test:e2e
pnpm build
```

## M1 Acceptance Checklist

- Owner can complete the six-step guided setup.
- Owner can view/create programs and batches with different enrollment models and fee cycles.
- Owner can paste at least 20 customer rows into Smart Paste Import and preview parsed rows.
- Duplicate phone, invalid phone, and missing fee warnings trigger.
- Customer profile table shows coverage period, next due date, renewal status, and fee status.
- Owner dashboard loads KPI cards and today's action items.
- Instructor role lands on `/i` and cannot access owner areas.
- Growth API routes return `403` for Lite accounts.
- `branch_id` exists as a nullable foundation column on Batch, Instructor, and Event tables.

## Needs From Client / Owner

- Supabase project URL and anon key.
- Supabase service role key for server-only operations.
- Vercel project access for deployment.
- GitHub repository destination and collaborator email for Sohail.
- Studio logo, UPI ID, QR code image, address, contact number, and first real program/batch/customer sample.
