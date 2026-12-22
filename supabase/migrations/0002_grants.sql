-- Table access rights. Needed where a project does not expose new tables automatically.
-- Row level security still decides which rows each person sees. Safe to run more than once.
grant usage on schema public to anon, authenticated, service_role;

grant select on public.ra_organizations, public.ra_usage to authenticated;
grant update (name) on public.ra_organizations to authenticated;

grant select, delete on public.ra_members to authenticated;
grant update (full_name, role) on public.ra_members to authenticated;

grant select, insert, update, delete on
  public.ra_invitations, public.ra_contracts, public.ra_requests, public.ra_request_comments,
  public.ra_templates, public.ra_drafts, public.ra_draft_versions to authenticated;

grant select, insert, update on public.ra_notifications to authenticated;
grant select, insert on public.ra_approvals, public.ra_signatures, public.ra_activity to authenticated;
grant update (status, note, decided_at) on public.ra_approvals to authenticated;
grant update (status) on public.ra_signatures to authenticated;

grant insert on public.ra_leads to anon, authenticated;

-- Used only by the Stripe webhook and by you.
grant all on
  public.ra_organizations, public.ra_members, public.ra_invitations, public.ra_contracts, public.ra_notifications,
  public.ra_requests, public.ra_request_comments, public.ra_templates, public.ra_drafts, public.ra_draft_versions,
  public.ra_approvals, public.ra_signatures, public.ra_activity, public.ra_usage, public.ra_leads to service_role;

grant execute on function public.ra_role(uuid), public.ra_limit(uuid, text) to authenticated;
grant execute on function public.ra_get_signature(uuid), public.ra_sign(uuid, text, boolean), public.ra_invite_preview(uuid) to anon, authenticated;
