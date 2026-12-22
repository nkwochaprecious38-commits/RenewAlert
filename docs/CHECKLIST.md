# Build checklist

## Done (builds; unit tests pass)
- [x] Sign up, sign in, sign out, route protection (tested against the live project)
- [x] Password recovery screens (email delivery not tested)
- [x] Database schema with row level security (tested on local Postgres with stubbed Supabase auth)
- [x] Dashboard, repository, upload, AI extraction, renewals, notifications, calendar and CSV export
- [x] Requests, templates, drafts, versions, approvals, e-signature
- [x] Reports, Ask AI, team and invitations, settings, billing, Stripe webhook

## Not done
- [ ] Workspace screens tested with real data (needs the SQL script run)
- [ ] AI features tested (needs GEMINI_API_KEY)
- [ ] Stripe activation tested (needs webhook secret and service role key)
- [ ] Reference-site audit (linksquares.com was blocked by the build environment)
- [ ] Public website: homepage, product, solutions, pricing, company, resources, support, legal, footer. `app/page.tsx` is a temporary entry page.
- [ ] Brand colours and official logo (`public/logo.svg`, `app/icon.svg` are stand-ins)
- [ ] Desktop, tablet and mobile visual checks
