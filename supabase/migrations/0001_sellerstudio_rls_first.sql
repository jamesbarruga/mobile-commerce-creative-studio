create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  plan text not null default 'free',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner',
  created_at timestamptz not null default now(),
  unique (workspace_id, user_id)
);

create or replace function public.is_workspace_member(target_workspace_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = target_workspace_id
      and wm.user_id = auth.uid()
  );
$$;

create table public.brands (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null,
  tone text,
  audience text,
  language text not null default 'English',
  style_keywords text[] not null default '{}',
  words_to_use text[] not null default '{}',
  words_to_avoid text[] not null default '{}',
  sample_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  brand_id uuid references public.brands(id) on delete set null,
  name text not null,
  asin text,
  product_url text,
  category text,
  price numeric,
  currency text not null default 'USD',
  short_description text,
  target_customer text,
  features text[] not null default '{}',
  benefits text[] not null default '{}',
  use_cases text[] not null default '{}',
  materials text,
  variants text[] not null default '{}',
  included_items text[] not null default '{}',
  specifications jsonb not null default '{}'::jsonb,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_claims (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  claim_text text not null,
  claim_status text not null check (claim_status in ('approved', 'needs_proof', 'prohibited')),
  marketplace_relevance text[] not null default '{}',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.claim_evidence (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  product_claim_id uuid not null references public.product_claims(id) on delete cascade,
  evidence_type text not null default 'note',
  source text,
  file_url text,
  notes text,
  status text not null default 'unknown',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.account_capabilities (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  marketplace text not null,
  capability_key text not null,
  status text not null default 'unknown',
  notes text,
  direct_publish_authorized boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, marketplace, capability_key)
);

create table public.marketplace_rule_sets (
  id uuid primary key default gen_random_uuid(),
  marketplace text not null,
  region text,
  category_scope text,
  rule_type text not null,
  field_affected text not null,
  severity text not null check (severity in ('pass', 'warn', 'block')),
  effective_date date,
  source_url text,
  user_message text not null,
  metadata jsonb not null default '{}'::jsonb,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  asset_type text not null,
  source text not null default 'upload',
  storage_path text not null,
  thumbnail_path text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.content_packs (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  brand_id uuid references public.brands(id) on delete set null,
  channel text not null default 'amazon',
  source_marketplace text not null,
  target_marketplaces text[] not null default '{}',
  goal text not null default 'global_listing_pack',
  title text,
  status text not null default 'draft',
  summary text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.prompt_recipes (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references public.workspaces(id) on delete cascade,
  recipe_key text not null,
  version text not null,
  status text not null default 'draft',
  schema_name text not null,
  prompt_template text not null,
  approved_by uuid references auth.users(id) on delete set null,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, recipe_key, version)
);

create table public.generated_outputs (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  content_pack_id uuid not null references public.content_packs(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  output_type text not null,
  marketplace text not null,
  title text not null,
  body text not null,
  status text not null default 'draft',
  compliance_state text not null default 'pass',
  prompt_recipe_id uuid references public.prompt_recipes(id) on delete set null,
  source_fact_ids text[] not null default '{}',
  metadata jsonb not null default '{}'::jsonb,
  version_number int not null default 1,
  parent_output_id uuid references public.generated_outputs(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.rule_check_results (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  content_pack_id uuid references public.content_packs(id) on delete cascade,
  generated_output_id uuid references public.generated_outputs(id) on delete cascade,
  rule_set_id uuid references public.marketplace_rule_sets(id) on delete set null,
  result text not null check (result in ('pass', 'warn', 'block')),
  message text not null,
  affected_text text,
  safer_rewrite text,
  user_acknowledged_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.agent_runs (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  content_pack_id uuid references public.content_packs(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  visible_task text not null,
  status text not null default 'queued',
  prompt_recipe_versions jsonb not null default '{}'::jsonb,
  provider text,
  model text,
  latency_ms int,
  estimated_cost numeric,
  error_message text,
  trace jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.media_jobs (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  generated_output_id uuid references public.generated_outputs(id) on delete set null,
  provider text,
  status text not null default 'queued',
  source_media_ids uuid[] not null default '{}',
  brief jsonb not null default '{}'::jsonb,
  cost_ceiling numeric,
  result_media_asset_id uuid references public.media_assets(id) on delete set null,
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.exports (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  content_pack_id uuid not null references public.content_packs(id) on delete cascade,
  export_type text not null,
  storage_path text,
  platform text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.export_templates (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references public.workspaces(id) on delete cascade,
  name text not null,
  marketplace text,
  export_type text not null,
  template jsonb not null default '{}'::jsonb,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  event_name text not null,
  properties jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create trigger set_workspaces_updated_at
before update on public.workspaces
for each row execute function public.set_updated_at();
create trigger set_brands_updated_at
before update on public.brands
for each row execute function public.set_updated_at();
create trigger set_products_updated_at
before update on public.products
for each row execute function public.set_updated_at();
create trigger set_claims_updated_at
before update on public.product_claims
for each row execute function public.set_updated_at();
create trigger set_claim_evidence_updated_at
before update on public.claim_evidence
for each row execute function public.set_updated_at();
create trigger set_capabilities_updated_at
before update on public.account_capabilities
for each row execute function public.set_updated_at();
create trigger set_marketplace_rules_updated_at
before update on public.marketplace_rule_sets
for each row execute function public.set_updated_at();
create trigger set_content_packs_updated_at
before update on public.content_packs
for each row execute function public.set_updated_at();
create trigger set_prompt_recipes_updated_at
before update on public.prompt_recipes
for each row execute function public.set_updated_at();
create trigger set_outputs_updated_at
before update on public.generated_outputs
for each row execute function public.set_updated_at();
create trigger set_agent_runs_updated_at
before update on public.agent_runs
for each row execute function public.set_updated_at();
create trigger set_media_jobs_updated_at
before update on public.media_jobs
for each row execute function public.set_updated_at();
create trigger set_export_templates_updated_at
before update on public.export_templates
for each row execute function public.set_updated_at();

alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.brands enable row level security;
alter table public.products enable row level security;
alter table public.product_claims enable row level security;
alter table public.claim_evidence enable row level security;
alter table public.account_capabilities enable row level security;
alter table public.marketplace_rule_sets enable row level security;
alter table public.media_assets enable row level security;
alter table public.content_packs enable row level security;
alter table public.prompt_recipes enable row level security;
alter table public.generated_outputs enable row level security;
alter table public.rule_check_results enable row level security;
alter table public.agent_runs enable row level security;
alter table public.media_jobs enable row level security;
alter table public.exports enable row level security;
alter table public.export_templates enable row level security;
alter table public.events enable row level security;

create policy "workspace owners can create workspaces"
on public.workspaces for insert
with check (owner_user_id = auth.uid());

create policy "members can read their workspaces"
on public.workspaces for select
using (public.is_workspace_member(id));

create policy "owners can update workspaces"
on public.workspaces for update
using (owner_user_id = auth.uid())
with check (owner_user_id = auth.uid());

create policy "members can read memberships"
on public.workspace_members for select
using (public.is_workspace_member(workspace_id));

create policy "owners can manage memberships"
on public.workspace_members for all
using (
  exists (
    select 1 from public.workspaces w
    where w.id = workspace_id and w.owner_user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.workspaces w
    where w.id = workspace_id and w.owner_user_id = auth.uid()
  )
);

create policy "workspace members can read brands"
on public.brands for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write brands"
on public.brands for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members can read products"
on public.products for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write products"
on public.products for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members can read claims"
on public.product_claims for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write claims"
on public.product_claims for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members can read claim evidence"
on public.claim_evidence for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write claim evidence"
on public.claim_evidence for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members can read account capabilities"
on public.account_capabilities for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write account capabilities"
on public.account_capabilities for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "marketplace rules are readable"
on public.marketplace_rule_sets for select
using (active = true);

create policy "workspace members can read media assets"
on public.media_assets for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write media assets"
on public.media_assets for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members can read content packs"
on public.content_packs for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write content packs"
on public.content_packs for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members can read prompt recipes"
on public.prompt_recipes for select
using (workspace_id is null or public.is_workspace_member(workspace_id));
create policy "workspace members can write prompt recipes"
on public.prompt_recipes for all
using (workspace_id is not null and public.is_workspace_member(workspace_id))
with check (workspace_id is not null and public.is_workspace_member(workspace_id));

create policy "workspace members can read generated outputs"
on public.generated_outputs for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write generated outputs"
on public.generated_outputs for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members can read rule results"
on public.rule_check_results for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write rule results"
on public.rule_check_results for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members can read agent runs"
on public.agent_runs for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write agent runs"
on public.agent_runs for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members can read media jobs"
on public.media_jobs for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write media jobs"
on public.media_jobs for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members can read exports"
on public.exports for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write exports"
on public.exports for all using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members can read export templates"
on public.export_templates for select
using (workspace_id is null or public.is_workspace_member(workspace_id));
create policy "workspace members can write export templates"
on public.export_templates for all
using (workspace_id is not null and public.is_workspace_member(workspace_id))
with check (workspace_id is not null and public.is_workspace_member(workspace_id));

create policy "workspace members can read events"
on public.events for select using (public.is_workspace_member(workspace_id));
create policy "workspace members can write events"
on public.events for insert with check (public.is_workspace_member(workspace_id));

insert into storage.buckets (id, name, public)
values ('sellerstudio-product-media', 'sellerstudio-product-media', false)
on conflict (id) do nothing;

create policy "workspace media read"
on storage.objects for select
using (
  bucket_id = 'sellerstudio-product-media'
  and public.is_workspace_member((storage.foldername(name))[1]::uuid)
);

create policy "workspace media insert"
on storage.objects for insert
with check (
  bucket_id = 'sellerstudio-product-media'
  and public.is_workspace_member((storage.foldername(name))[1]::uuid)
);

create policy "workspace media update"
on storage.objects for update
using (
  bucket_id = 'sellerstudio-product-media'
  and public.is_workspace_member((storage.foldername(name))[1]::uuid)
)
with check (
  bucket_id = 'sellerstudio-product-media'
  and public.is_workspace_member((storage.foldername(name))[1]::uuid)
);

create policy "workspace media delete"
on storage.objects for delete
using (
  bucket_id = 'sellerstudio-product-media'
  and public.is_workspace_member((storage.foldername(name))[1]::uuid)
);
