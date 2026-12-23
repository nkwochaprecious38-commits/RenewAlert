# RenewAlert

Contract repository, renewal alerts, intake requests, drafting, approvals and e-signature. Next.js 16, TypeScript, Tailwind CSS, Supabase, Gemini, Stripe Payment Links.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev
```

`npm test`, `npm run typecheck` and `npm run build` check the project.

## Supabase setup (required)

1. In the SQL editor, run `supabase/migrations/0001_init.sql` once, then `supabase/migrations/0002_grants.sql`. All tables, functions and the storage bucket use an `ra_` / `ra-` prefix, so it can share a project with other apps.
2. Authentication > URL Configuration > Redirect URLs: add `https://YOUR-DOMAIN/auth/callback**` (and `http://localhost:3000/auth/callback**`). If this project also serves another app, leave its Site URL alone.
3. Email confirmation is currently off in the project, so new accounts are signed in immediately. Consider turning it on before launch.
4. Password reset and confirmation emails use the project's email settings. Configure custom SMTP for production.

## Environment variables

See `.env.example`. `NEXT_PUBLIC_*` values are built into the app, so set them **before** building. Never expose the service role key.

## Payments

Plans: Starter $47, Growth $57, Business $97 (shown as monthly).

1. In Stripe, add a webhook to `https://YOUR-DOMAIN/api/stripe/webhook` for `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `customer.subscription.updated` and `customer.subscription.deleted`.
2. Set `STRIPE_WEBHOOK_SECRET` and `SUPABASE_SERVICE_ROLE_KEY`.
3. In each Payment Link, set the after-payment redirect to `https://YOUR-DOMAIN/app/billing`.

A plan is activated only by a signed webhook. The plan is matched by the amount paid, so discounts, taxes or price changes need `lib/stripe.ts` updated. To activate by hand, run in the SQL editor:

```sql
update ra_organizations set plan = 'growth', subscription_status = 'active' where id = '...';
```

The links supplied are Stripe **test** links. Replace them with live links before launch.

## AI

Set `GEMINI_API_KEY`. Without it, AI extraction, drafting help and Ask AI are disabled and say so. Scanned (image-only) PDFs are not read.

## Deploy to Hostinger

The build uses Webpack (`next build --webpack`) because Hostinger's Linux is too old for Turbopack. Keep that flag.

**Node.js web app (hPanel):** import this repository, choose Next.js, Node 22, build command `npm run build`, start command `npm start`, and add the environment variables before the first build.

**VPS:**

```bash
npm ci && npm run build && npx pm2 start npm --name renewalert -- start
```

Then point Nginx at port 3000 and enable HTTPS. Allow request bodies of at least 11 MB (`client_max_body_size 11m;`).

## Contact form

Messages from `/contact` are stored in the `ra_leads` table. Read them in the Supabase table editor; no email is sent.

## Known limits

- Plans differ only by contract, seat and AI limits.
- Approval before signature is checked by the app, not by the database.

- Reminders appear in the app and as calendar exports. No email is sent (no email provider configured).
- Signing links and invitations are copied and sent by you.
- E-signature records a typed name, consent and time. It is not a certificate-based signature.
