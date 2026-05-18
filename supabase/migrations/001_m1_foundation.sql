create type public.plan_tier as enum ('lite', 'growth');
create type public.user_role as enum ('owner', 'instructor');
create type public.record_status as enum ('active', 'inactive', 'draft');
create type public.enrollment_model as enum ('batch', 'rolling');
create type public.billing_period_type as enum ('four_week', 'monthly', 'custom');
create type public.import_row_status as enum ('ready', 'warning', 'skipped');

create table public.studios (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  address text,
  contact_number text,
  city text,
  state text,
  upi_id text,
  qr_url text,
  default_fee_due_rule text default 'Due at the start of each coverage period',
  plan_tier public.plan_tier not null default 'lite',
  setup_completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.studio_settings (
  studio_id uuid primary key references public.studios(id) on delete cascade,
  default_customer_label text not null default 'Customer / Client',
  default_reminder_message text not null default 'Hi {{name}}, your fee for {{batch}} is due on {{due_date}}. You can pay via UPI: {{upi_id}}.',
  instructor_voucher_enabled boolean not null default false,
  voucher_due_day integer not null default 25,
  tds_helper_enabled boolean not null default false,
  tds_threshold_amount numeric(12,2) not null default 50000,
  instructor_projected_pay_visible boolean not null default false,
  default_instructor_group_link text,
  announcement_templates_json jsonb not null default '[]'::jsonb
);

create table public.app_users (
  id uuid primary key default gen_random_uuid(),
  auth_id uuid unique not null,
  studio_id uuid not null references public.studios(id) on delete cascade,
  name text not null,
  phone text,
  email text,
  role public.user_role not null,
  status public.record_status not null default 'active',
  created_at timestamptz not null default now()
);

create table public.branches (
  id uuid primary key default gen_random_uuid(),
  studio_id uuid not null references public.studios(id) on delete cascade,
  name text not null,
  address text,
  contact_number text,
  is_main boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.instructor_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.app_users(id) on delete cascade,
  studio_id uuid not null references public.studios(id) on delete cascade,
  branch_id uuid references public.branches(id),
  instructor_code text,
  pan text,
  default_pay_model text,
  notes text
);

create table public.programs (
  id uuid primary key default gen_random_uuid(),
  studio_id uuid not null references public.studios(id) on delete cascade,
  name text not null,
  category text not null,
  status public.record_status not null default 'active',
  created_at timestamptz not null default now()
);

create table public.batches (
  id uuid primary key default gen_random_uuid(),
  studio_id uuid not null references public.studios(id) on delete cascade,
  program_id uuid not null references public.programs(id) on delete restrict,
  instructor_id uuid references public.instructor_profiles(id),
  branch_id uuid references public.branches(id),
  name text not null,
  days text[] not null default '{}',
  start_time time not null,
  end_time time not null,
  capacity integer not null default 20,
  status public.record_status not null default 'active',
  default_fee numeric(12,2) not null default 0,
  enrollment_model public.enrollment_model not null,
  billing_period_type public.billing_period_type not null,
  cycle_start date not null,
  cycle_end date not null,
  fee_due_date date not null,
  holiday_policy text,
  cover_up_strategy text,
  adjusted_cycle_end date,
  whatsapp_group_link text,
  instructor_group_link text,
  created_at timestamptz not null default now()
);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  studio_id uuid not null references public.studios(id) on delete cascade,
  full_name text not null,
  phone text not null,
  email text,
  alternate_contact_name text,
  alternate_contact_phone text,
  tags text[] not null default '{}',
  status public.record_status not null default 'active',
  notes text,
  created_at timestamptz not null default now(),
  unique(studio_id, phone)
);

create table public.customer_batches (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  batch_id uuid not null references public.batches(id) on delete cascade,
  membership_type text not null default 'regular',
  fee_amount numeric(12,2) not null,
  coverage_start date not null,
  coverage_end date not null,
  next_due_date date not null,
  enrollment_model_override public.enrollment_model,
  status public.record_status not null default 'active',
  unique(customer_id, batch_id)
);

create table public.import_drafts (
  id uuid primary key default gen_random_uuid(),
  studio_id uuid not null references public.studios(id) on delete cascade,
  batch_id uuid not null references public.batches(id) on delete cascade,
  raw_text text not null,
  parsed_rows jsonb not null,
  created_by uuid not null references public.app_users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  studio_id uuid not null references public.studios(id) on delete cascade,
  branch_id uuid references public.branches(id),
  event_name text not null,
  event_type text not null,
  status public.record_status not null default 'draft',
  created_at timestamptz not null default now()
);

alter table public.studios enable row level security;
alter table public.studio_settings enable row level security;
alter table public.app_users enable row level security;
alter table public.branches enable row level security;
alter table public.instructor_profiles enable row level security;
alter table public.programs enable row level security;
alter table public.batches enable row level security;
alter table public.customers enable row level security;
alter table public.customer_batches enable row level security;
alter table public.import_drafts enable row level security;
alter table public.events enable row level security;
