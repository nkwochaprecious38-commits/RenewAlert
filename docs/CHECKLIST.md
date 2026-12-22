# Build checklist

Reference: linksquares.com (audited 2026-12-22: homepage, pricing, platform, repository, AI assistant, e-signature, integrations, security, about and one solution page, at desktop and mobile width).

## Done
- [x] Public site: home, platform, 16 feature pages, 11 solution pages, pricing, why, about, careers, contact, support, integrations, security, library and 6 guides, terms, privacy
- [x] No broken internal links; no sideways scrolling at 390, 768 and 1440px
- [x] Sign up, sign in, sign out, route protection (tested against the live project)
- [x] Database schema and access rules (tested on local Postgres with stubbed Supabase auth)
- [x] Application modules and Stripe webhook (builds; pure logic unit tested)

## Not verified
- [ ] Workspace screens with real data, file upload, contact form (need the SQL script run)
- [ ] AI features (need GEMINI_API_KEY)
- [ ] Paid plan activation (needs webhook secret and service role key)
- [ ] Password reset email delivery

## Differences from the reference
- Official logo not received: `public/logo.svg` and `app/icon.svg` are stand-ins
- No customer quotes, logos, award badges, outcome statistics or certifications (none exist for RenewAlert)
- Font is Instrument Sans (the reference uses a commercial typeface)
- Product illustrations and photographs replaced with CSS artwork and gradients
- Dropdown panels are original: the reference's could not be captured

## Not built
- [ ] Blog, events, webinars, customer stories, demo library (about 1,000 reference pages of their own content)
- [ ] Competitor comparison pages, partner and services pages, data processing addendum
- [ ] Redline comparison, clause library, playbooks, OCR of scanned files
- [ ] CRM, chat and cloud-storage connectors, public API
- [ ] Email notifications
