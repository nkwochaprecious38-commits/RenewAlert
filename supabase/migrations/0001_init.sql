-- RenewAlert schema. Every object is prefixed ra_ so it can share a Supabase project safely.
-- Run once in the Supabase SQL editor. No triggers are added to auth.users.

create table public.ra_organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  plan text not null default 'free' check (plan in ('free','starter','growth','business')),
  subscription_status text not null default 'none',
  stripe_customer_id text,
  stripe_subscription_id text,
  created_at timestamptz not null default now()
);

create table public.ra_members (
  org_id uuid not null references public.ra_organizations on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  email text not null,
  full_name text not null default '',
  role text not null check (role in ('owner','admin','member','viewer')),
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);

create table public.ra_invitations (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.ra_organizations on delete cascade,
  email text not null,
  role text not null check (role in ('admin','member','viewer')),
  token uuid not null unique default gen_random_uuid(),
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.ra_contracts (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.ra_organizations on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  counterparty text not null default '',
  contract_type text not null default 'Other',
  status text not null default 'active' check (status in ('draft','active','expired','terminated')),
  value numeric(14,2),
  currency text not null default 'USD',
  effective_date date,
  end_date date,
  auto_renew boolean not null default false,
  renewal_term_months int check (renewal_term_months between 1 and 120),
  notice_period_days int not null default 30 check (notice_period_days between 0 and 730),
  owner_id uuid references auth.users on delete set null,
  file_path text,
  file_name text,
  text_content text,
  summary text,
  clauses jsonb not null default '[]',
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, org_id),
  check (file_path is null or file_path like org_id::text || '/%')
);

create table public.ra_notifications (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.ra_organizations on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  contract_id uuid not null,
  kind text not null,
  title text not null,
  due_date date not null,
  read_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, contract_id, kind, due_date),
  foreign key (contract_id, org_id) references public.ra_contracts (id, org_id) on delete cascade
);

create table public.ra_requests (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.ra_organizations on delete cascade,
  title text not null,
  description text not null default '',
  contract_type text not null default 'Other',
  priority text not null default 'medium' check (priority in ('low','medium','high','urgent')),
  status text not null default 'new' check (status in ('new','in_progress','waiting','done')),
  requester_id uuid references auth.users on delete set null,
  assignee_id uuid references auth.users on delete set null,
  due_date date,
  created_at timestamptz not null default now(),
  unique (id, org_id)
);

create table public.ra_request_comments (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  request_id uuid not null,
  author_id uuid references auth.users on delete set null,
  body text not null,
  created_at timestamptz not null default now(),
  foreign key (request_id, org_id) references public.ra_requests (id, org_id) on delete cascade
);

create table public.ra_templates (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.ra_organizations on delete cascade,
  name text not null,
  category text not null default 'Other',
  body text not null,
  created_at timestamptz not null default now()
);

create table public.ra_drafts (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.ra_organizations on delete cascade,
  title text not null,
  counterparty text not null default '',
  body text not null,
  status text not null default 'draft' check (status in ('draft','in_review','approved','sent','signed')),
  created_by uuid references auth.users on delete set null,
  updated_at timestamptz not null default now(),
  unique (id, org_id)
);

create table public.ra_draft_versions (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  draft_id uuid not null,
  body text not null,
  created_by uuid references auth.users on delete set null,
  created_at timestamptz not null default now(),
  foreign key (draft_id, org_id) references public.ra_drafts (id, org_id) on delete cascade
);

create table public.ra_approvals (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  draft_id uuid not null,
  approver_id uuid not null references auth.users on delete cascade,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  note text not null default '',
  decided_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (draft_id, org_id) references public.ra_drafts (id, org_id) on delete cascade
);

create table public.ra_signatures (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  draft_id uuid not null,
  signer_name text not null,
  signer_email text not null,
  token uuid not null unique default gen_random_uuid(),
  document_title text not null,
  document_body text not null,
  status text not null default 'pending' check (status in ('pending','signed','declined','void')),
  signed_name text,
  signed_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (draft_id, org_id) references public.ra_drafts (id, org_id) on delete cascade
);

create table public.ra_activity (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.ra_organizations on delete cascade,
  actor_id uuid references auth.users on delete set null,
  action text not null,
  detail text not null default '',
  created_at timestamptz not null default now()
);

create table public.ra_usage (
  org_id uuid not null references public.ra_organizations on delete cascade,
  period text not null,
  ai_actions int not null default 0,
  primary key (org_id, period)
);

-- Helpers ------------------------------------------------------------------
create function public.ra_role(p_org uuid) returns text
language sql stable security definer set search_path = public as
$$ select role from ra_members where org_id = p_org and user_id = auth.uid() $$;

create function public.ra_limit(p_org uuid, p_kind text) returns int
language sql stable security definer set search_path = public as $$
  select case p_kind
    when 'contracts' then case plan when 'business' then 2000 when 'growth' then 250 when 'starter' then 50 else 3 end
    when 'ai'        then case plan when 'business' then 1000 when 'growth' then 250 when 'starter' then 50 else 5 end
    when 'seats'     then case plan when 'business' then 50   when 'growth' then 10  when 'starter' then 3  else 2 end
  end from ra_organizations where id = p_org
$$;

create function public.ra_create_organization(p_name text, p_full_name text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_org uuid;
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  perform pg_advisory_xact_lock(hashtext(auth.uid()::text));
  select org_id into v_org from ra_members where user_id = auth.uid() limit 1;
  if v_org is not null then return v_org; end if;
  insert into ra_organizations (name) values (p_name) returning id into v_org;
  insert into ra_members (org_id, user_id, email, full_name, role)
    values (v_org, auth.uid(), coalesce(auth.jwt()->>'email',''), coalesce(p_full_name,''), 'owner');
  insert into ra_templates (org_id, name, category, body) values
    (v_org, 'Mutual Non-Disclosure Agreement', 'NDA',
     E'MUTUAL NON-DISCLOSURE AGREEMENT\n\nThis Agreement is made on {{effective_date}} between {{company_name}} and {{counterparty_name}}.\n\n1. Confidential Information. Each party may disclose information that is confidential. The receiving party will use it only to evaluate the proposed relationship.\n2. Term. This Agreement lasts {{term_months}} months.\n3. Governing Law. This Agreement is governed by the laws of {{governing_law}}.'),
    (v_org, 'Services Agreement', 'Services',
     E'SERVICES AGREEMENT\n\n{{company_name}} engages {{counterparty_name}} from {{effective_date}} for {{term_months}} months.\n\n1. Services. {{services_description}}\n2. Fees. {{fee_amount}}.\n3. Renewal. This Agreement renews for successive terms unless either party gives {{notice_days}} days written notice.\n4. Governing Law. {{governing_law}}.');
  return v_org;
end $$;

create function public.ra_invite_preview(p_token uuid) returns table (org_name text, email text, role text)
language sql stable security definer set search_path = public as $$
  select o.name, i.email, i.role from ra_invitations i join ra_organizations o on o.id = i.org_id
  where i.token = p_token and i.accepted_at is null
$$;

create function public.ra_accept_invitation(p_token uuid, p_full_name text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v ra_invitations;
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  select * into v from ra_invitations where token = p_token and accepted_at is null for update;
  if v.id is null or lower(v.email) <> lower(auth.jwt()->>'email') then
    raise exception 'This invitation is not valid for your account';
  end if;
  perform 1 from ra_organizations where id = v.org_id for update;
  if (select count(*) from ra_members where org_id = v.org_id) >= ra_limit(v.org_id, 'seats') then
    raise exception 'This workspace has no free seats';
  end if;
  insert into ra_members (org_id, user_id, email, full_name, role)
    values (v.org_id, auth.uid(), v.email, coalesce(p_full_name,''), v.role) on conflict do nothing;
  update ra_invitations set accepted_at = now() where id = v.id;
  return v.org_id;
end $$;

create function public.ra_consume_ai(p_org uuid) returns boolean
language plpgsql security definer set search_path = public as $$
declare v_period text := to_char(now() at time zone 'utc', 'YYYY-MM'); v_ok int;
begin
  if ra_role(p_org) is null or ra_role(p_org) = 'viewer' then return false; end if;
  insert into ra_usage (org_id, period) values (p_org, v_period) on conflict do nothing;
  update ra_usage set ai_actions = ai_actions + 1
    where org_id = p_org and period = v_period and ai_actions < ra_limit(p_org, 'ai');
  get diagnostics v_ok = row_count;
  return v_ok = 1;
end $$;

create function public.ra_enforce_contract_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform 1 from ra_organizations where id = new.org_id for update;
  if (select count(*) from ra_contracts where org_id = new.org_id) >= ra_limit(new.org_id, 'contracts') then
    raise exception 'PLAN_LIMIT: your plan''s contract limit is reached';
  end if;
  return new;
end $$;
create trigger ra_contract_limit before insert on public.ra_contracts
  for each row execute function public.ra_enforce_contract_limit();

-- Public signing: the unguessable token is the credential.
create function public.ra_get_signature(p_token uuid)
returns table (signer_name text, signer_email text, document_title text, document_body text, status text, signed_name text, signed_at timestamptz)
language sql stable security definer set search_path = public as $$
  select signer_name, signer_email, document_title, document_body, status, signed_name, signed_at
  from ra_signatures where token = p_token
$$;

create function public.ra_sign(p_token uuid, p_name text, p_decline boolean) returns boolean
language plpgsql security definer set search_path = public as $$
declare v ra_signatures;
begin
  select * into v from ra_signatures where token = p_token and status = 'pending' for update;
  if v.id is null then return false; end if;
  if not p_decline and char_length(trim(coalesce(p_name,''))) < 2 then return false; end if;
  update ra_signatures set status = case when p_decline then 'declined' else 'signed' end,
    signed_name = case when p_decline then null else trim(p_name) end, signed_at = now() where id = v.id;
  if not p_decline and not exists (select 1 from ra_signatures where draft_id = v.draft_id and status = 'pending') then
    update ra_drafts set status = 'signed', updated_at = now() where id = v.draft_id;
  end if;
  insert into ra_activity (org_id, action, detail)
    values (v.org_id, case when p_decline then 'signature.declined' else 'signature.signed' end, v.signer_email || ' · ' || v.document_title);
  return true;
end $$;

-- Row level security --------------------------------------------------------
alter table public.ra_organizations enable row level security;
alter table public.ra_members enable row level security;
alter table public.ra_invitations enable row level security;
alter table public.ra_contracts enable row level security;
alter table public.ra_notifications enable row level security;
alter table public.ra_requests enable row level security;
alter table public.ra_request_comments enable row level security;
alter table public.ra_templates enable row level security;
alter table public.ra_drafts enable row level security;
alter table public.ra_draft_versions enable row level security;
alter table public.ra_approvals enable row level security;
alter table public.ra_signatures enable row level security;
alter table public.ra_activity enable row level security;
alter table public.ra_usage enable row level security;

create policy read on public.ra_organizations for select using (ra_role(id) is not null);
create policy rename on public.ra_organizations for update using (ra_role(id) in ('owner','admin'));
-- Plan and billing columns are writable only by the service role.
revoke insert, update, delete on public.ra_organizations from anon, authenticated;
grant update (name) on public.ra_organizations to authenticated;

create policy read on public.ra_members for select using (ra_role(org_id) is not null);
create policy manage on public.ra_members for delete using (ra_role(org_id) in ('owner','admin') and role <> 'owner');
create policy change on public.ra_members for update
  using (ra_role(org_id) = 'owner' and role <> 'owner') with check (role <> 'owner');
create policy self on public.ra_members for update using (user_id = auth.uid()) with check (user_id = auth.uid());
revoke insert, update on public.ra_members from anon, authenticated;
grant update (full_name, role) on public.ra_members to authenticated;

-- A member may rename themselves but never change their own role.
create function public.ra_guard_member() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.role <> old.role and (old.user_id = auth.uid() or ra_role(old.org_id) <> 'owner') then
    raise exception 'Not allowed to change this role';
  end if;
  if new.full_name <> old.full_name and old.user_id <> auth.uid() then
    raise exception 'Not allowed to rename another member';
  end if;
  return new;
end $$;
create trigger ra_member_guard before update on public.ra_members
  for each row execute function public.ra_guard_member();

create policy admins on public.ra_invitations for all
  using (ra_role(org_id) in ('owner','admin')) with check (ra_role(org_id) in ('owner','admin'));

do $$
declare t text;
begin
  foreach t in array array['ra_contracts','ra_requests','ra_request_comments','ra_templates','ra_drafts','ra_draft_versions'] loop
    execute format('create policy read on public.%I for select using (ra_role(org_id) is not null)', t);
    execute format('create policy write on public.%I for all using (ra_role(org_id) in (''owner'',''admin'',''member'')) with check (ra_role(org_id) in (''owner'',''admin'',''member''))', t);
  end loop;
end $$;

create policy own on public.ra_notifications for select using (user_id = auth.uid() and ra_role(org_id) is not null);
create policy own_add on public.ra_notifications for insert with check (user_id = auth.uid() and ra_role(org_id) is not null);
create policy own_read on public.ra_notifications for update using (user_id = auth.uid()) with check (user_id = auth.uid() and ra_role(org_id) is not null);

create policy read on public.ra_approvals for select using (ra_role(org_id) is not null);
create policy ask on public.ra_approvals for insert with check (ra_role(org_id) in ('owner','admin','member') and status = 'pending');
create policy decide on public.ra_approvals for update using (approver_id = auth.uid() and ra_role(org_id) is not null)
  with check (approver_id = auth.uid() and ra_role(org_id) is not null);
revoke update on public.ra_approvals from anon, authenticated;
grant update (status, note, decided_at) on public.ra_approvals to authenticated;

create policy read on public.ra_signatures for select using (ra_role(org_id) is not null);
create policy send on public.ra_signatures for insert
  with check (ra_role(org_id) in ('owner','admin','member') and status = 'pending' and signed_at is null and signed_name is null);
create policy void on public.ra_signatures for update
  using (ra_role(org_id) in ('owner','admin','member') and status = 'pending') with check (status = 'void');
revoke update, delete on public.ra_signatures from anon, authenticated;
grant update (status) on public.ra_signatures to authenticated;

create policy read on public.ra_activity for select using (ra_role(org_id) is not null);
create policy log on public.ra_activity for insert with check (ra_role(org_id) is not null and actor_id = auth.uid());
create policy read on public.ra_usage for select using (ra_role(org_id) is not null);

revoke execute on function public.ra_create_organization(text,text), public.ra_accept_invitation(uuid,text), public.ra_consume_ai(uuid) from public, anon;
grant execute on function public.ra_create_organization(text,text), public.ra_accept_invitation(uuid,text), public.ra_consume_ai(uuid) to authenticated;

-- Storage -------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit) values ('ra-contracts','ra-contracts', false, 10485760)
  on conflict (id) do nothing;
create policy ra_files_read on storage.objects for select to authenticated
  using (bucket_id = 'ra-contracts' and public.ra_role(((storage.foldername(name))[1])::uuid) is not null);
create policy ra_files_add on storage.objects for insert to authenticated
  with check (bucket_id = 'ra-contracts' and public.ra_role(((storage.foldername(name))[1])::uuid) in ('owner','admin','member'));
create policy ra_files_del on storage.objects for delete to authenticated
  using (bucket_id = 'ra-contracts' and public.ra_role(((storage.foldername(name))[1])::uuid) in ('owner','admin','member'));

-- Contact form: anyone may write, nobody can read through the API.
create table public.ra_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200 and position('@' in email) > 1),
  company text not null default '' check (char_length(company) <= 120),
  message text not null check (char_length(message) between 1 and 4000),
  created_at timestamptz not null default now()
);
alter table public.ra_leads enable row level security;
create policy submit on public.ra_leads for insert to anon, authenticated with check (true);
