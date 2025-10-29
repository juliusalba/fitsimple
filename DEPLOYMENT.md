# Production Deployment Guide

This project deploys as a secure SPA on Vercel with Supabase for backend (Postgres, Auth, Storage, Edge Functions). Follow these steps end-to-end.

## Prerequisites
- Node.js 18+ and `pnpm`
- Supabase account and project
- Vercel account
- GitHub repository connected to this codebase
- Supabase CLI installed: `brew install supabase/tap/supabase` (macOS)

## 1) Secure Environment Setup
- Copy `.env.example` to `.env.local` and set values:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
  - `VITE_PAYPAL_CLIENT_ID`
- Do not commit real secrets. `.env*` is already gitignored.
- The frontend uses `import.meta.env.VITE_*` values (12-Factor compliant).

## 2) Supabase Project & Schema
1. Create a Supabase project in the dashboard.
2. Obtain:
   - Project `URL`
   - `anon` key
   - `service_role` key (keep strictly secret; never expose to frontend)
3. Login and link the CLI:
   ```bash
   supabase login
   supabase link --project-ref <YOUR_PROJECT_REF>
   ```
4. Push database schema migrations:
   ```bash
   supabase db push
   ```
5. Verify Row Level Security policies and tables are present (see `supabase/tables/`).

## 3) Edge Functions Deployment
1. Deploy all functions:
   ```bash
   supabase functions deploy
   ```
2. Set project secrets used by functions (PayPal + Supabase):
   ```bash
   supabase secrets set \
     PAYPAL_CLIENT_ID=your_paypal_client_id \
     PAYPAL_CLIENT_SECRET=your_paypal_client_secret \
     SUPABASE_URL=your_supabase_url \
     SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```
   Notes:
   - These are available to all functions via `Deno.env.get`.
   - Never expose `service_role` in frontend; it is only for server-side use.

## 4) Vercel Hosting (Frontend)
1. Import the GitHub repo in Vercel.
2. Set Environment Variables in Vercel Project Settings → Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_PAYPAL_CLIENT_ID`
3. Framework: Vite (auto-detected). Build command: `pnpm build`. Output directory: `dist`.
4. `vercel.json` is included and enforces production-grade security headers (CSP, HSTS, etc.).
5. Deploy. Vercel will build and host the `dist` output.

## 5) CI: Lint & Build
This repo includes `.github/workflows/ci.yml` to lint and build on every push/PR.
Set the following GitHub repository secrets so CI can build:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_PAYPAL_CLIENT_ID`

## 6) Post-Deployment Validation
- Visit the production URL and complete the login → onboarding flow.
- Confirm protected routes redirect correctly based on `onboarding_completed`.
- Test Supabase RLS with multiple users (data isolation).
- Run key functions:
  - `create-demo-user` (optional): creates a demo account
  - `paypal-subscription`: ensure credentials configured; test sandbox first

## 7) Operations & Security
- Rotate secrets regularly; use Vercel / Supabase secret stores.
- Monitor logs, errors, and performance; add alerts for SLO breaches.
- Keep dependencies up to date; run CI on every change.

## Troubleshooting
- Build fails on Vercel: ensure env vars set for the `Production` environment.
- Supabase schema not applied: confirm project is linked (`supabase link`) and rerun `supabase db push`.
- Edge function env missing: check `supabase secrets list` and redeploy functions.

---
This guide adheres to security-first and 12-Factor principles: config via env, stateless frontend, audited backend secrets, and hardened headers.