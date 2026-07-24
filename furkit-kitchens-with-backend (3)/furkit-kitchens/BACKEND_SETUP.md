# Booking Backend Setup — Supabase + Resend + Vercel

This wires the "Book a free consultation" form to a real backend:
- **Supabase** — a hosted Postgres database. Every submission is saved as a row, and you get a free dashboard to browse/search/export bookings.
- **Resend** — an email API. Sends you a notification email the instant someone submits the form.
- **Vercel Serverless Function** (`/api/book.js`) — glues the two together. No server to manage; it deploys automatically with your site.

## 1. Create the Supabase project & table

1. Go to https://supabase.com → sign up (free) → **New project**.
2. Once it's created, open **SQL Editor** and run:

```sql
create table bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  message text,
  created_at timestamptz not null default now()
);
```

3. Go to **Project Settings → API**. Copy:
   - `Project URL` → this is your `SUPABASE_URL`
   - `service_role` key (NOT the `anon` key — this one bypasses row-level security and must stay server-side only) → this is your `SUPABASE_SERVICE_KEY`

You can now browse every booking anytime under **Table Editor → bookings** in the Supabase dashboard.

## 2. Create the Resend account & API key

1. Go to https://resend.com → sign up (free tier: 3,000 emails/month).
2. **API Keys** → create a new key → this is your `RESEND_API_KEY`.
3. To send from your own domain (e.g. `bookings@furkitkitchens.com`) instead of Resend's test address, go to **Domains → Add Domain** and add the DNS records they give you (takes a few minutes to verify). Until then, you can send from `onboarding@resend.dev` for testing.
4. Set `NOTIFY_EMAIL` to whichever inbox should receive new-booking alerts (this can be a normal Gmail/Outlook address — it's just the recipient).

## 3. Add environment variables in Vercel

In your Vercel project → **Settings → Environment Variables**, add:

| Key | Value |
|---|---|
| `SUPABASE_URL` | from step 1 |
| `SUPABASE_SERVICE_KEY` | from step 1 |
| `RESEND_API_KEY` | from step 2 |
| `NOTIFY_EMAIL` | the inbox to receive alerts |
| `FROM_EMAIL` | e.g. `bookings@yourdomain.com` (or `onboarding@resend.dev` while testing) |

Redeploy after adding them (env vars only apply to new deployments).

## 4. Local testing (optional)

```bash
npm i -g vercel
vercel dev
```

Copy `.env.example` to `.env` and fill in your real values first — `vercel dev` picks it up automatically and runs both the Vite frontend and the `/api/book` function together.

## That's it

Once deployed, submitting the form on the live site will:
1. Insert the booking into your Supabase `bookings` table.
2. Email `NOTIFY_EMAIL` with the details.

No code changes needed beyond this — the form (`ConsultationModal.jsx`) is already calling `/api/book`.
