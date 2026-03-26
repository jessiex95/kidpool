-- KidPool Database Schema
-- Run this against your Supabase project SQL editor

-- Enable required extensions
create extension if not exists "uuid-ossp";

-- ============================================================
-- TABLES
-- ============================================================

create table public.users (
    id uuid primary key default uuid_generate_v4(),
    phone text unique not null,
    name text not null default '',
    photo_url text,
    address text,
    latitude double precision,
    longitude double precision,
    role text not null default 'rider' check (role in ('driver', 'rider', 'both')),
    reliability_score integer not null default 100,
    onboarding_complete boolean not null default false,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.children (
    id uuid primary key default uuid_generate_v4(),
    parent_id uuid not null references public.users(id) on delete cascade,
    name text not null,
    age integer not null,
    car_seat_required boolean not null default false,
    created_at timestamptz not null default now()
);

create table public.cars (
    id uuid primary key default uuid_generate_v4(),
    parent_id uuid not null references public.users(id) on delete cascade,
    make text not null,
    model text not null,
    color text not null,
    plate text not null,
    capacity integer not null default 3,
    created_at timestamptz not null default now()
);

create table public.schools (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    invite_code text unique not null,
    address text,
    latitude double precision,
    longitude double precision,
    created_at timestamptz not null default now()
);

create table public.school_members (
    id uuid primary key default uuid_generate_v4(),
    user_id uuid not null references public.users(id) on delete cascade,
    school_id uuid not null references public.schools(id) on delete cascade,
    joined_at timestamptz not null default now(),
    unique(user_id, school_id)
);

create table public.pods (
    id uuid primary key default uuid_generate_v4(),
    school_id uuid not null references public.schools(id) on delete cascade,
    name text,
    created_at timestamptz not null default now()
);

create table public.pod_members (
    id uuid primary key default uuid_generate_v4(),
    pod_id uuid not null references public.pods(id) on delete cascade,
    user_id uuid not null references public.users(id) on delete cascade,
    role text not null default 'rider' check (role in ('driver', 'rider', 'both')),
    joined_at timestamptz not null default now(),
    unique(pod_id, user_id)
);

create table public.schedules (
    id uuid primary key default uuid_generate_v4(),
    user_id uuid not null references public.users(id) on delete cascade,
    pod_id uuid references public.pods(id) on delete set null,
    day_of_week integer not null check (day_of_week between 1 and 5), -- 1=Mon, 5=Fri
    morning boolean not null default false,
    afternoon boolean not null default false,
    capacity integer not null default 0,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.rides (
    id uuid primary key default uuid_generate_v4(),
    pod_id uuid not null references public.pods(id) on delete cascade,
    driver_id uuid not null references public.users(id),
    date date not null,
    direction text not null check (direction in ('to_school', 'from_school')),
    status text not null default 'scheduled' check (status in ('scheduled', 'active', 'completed', 'cancelled')),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.ride_tracking (
    id uuid primary key default uuid_generate_v4(),
    ride_id uuid not null references public.rides(id) on delete cascade,
    lat double precision not null,
    lng double precision not null,
    timestamp timestamptz not null default now()
);

create table public.cancellations (
    id uuid primary key default uuid_generate_v4(),
    ride_id uuid not null references public.rides(id) on delete cascade,
    user_id uuid not null references public.users(id),
    reason text not null check (reason in ('sick_child', 'car_trouble', 'emergency', 'other')),
    reason_note text,
    hours_notice double precision not null default 0,
    score_impact integer not null default 0,
    created_at timestamptz not null default now()
);

-- ============================================================
-- INDEXES
-- ============================================================

create index idx_children_parent on public.children(parent_id);
create index idx_cars_parent on public.cars(parent_id);
create index idx_school_members_user on public.school_members(user_id);
create index idx_school_members_school on public.school_members(school_id);
create index idx_pod_members_pod on public.pod_members(pod_id);
create index idx_pod_members_user on public.pod_members(user_id);
create index idx_schedules_user on public.schedules(user_id);
create index idx_schedules_pod on public.schedules(pod_id);
create index idx_rides_pod on public.rides(pod_id);
create index idx_rides_driver on public.rides(driver_id);
create index idx_rides_date on public.rides(date);
create index idx_ride_tracking_ride on public.ride_tracking(ride_id);
create index idx_cancellations_ride on public.cancellations(ride_id);

-- ============================================================
-- UPDATED_AT TRIGGER
-- ============================================================

create or replace function public.handle_updated_at()
returns trigger as $$
begin
    new.updated_at = now();
    return new;
end;
$$ language plpgsql;

create trigger set_updated_at_users
    before update on public.users
    for each row execute function public.handle_updated_at();

create trigger set_updated_at_schedules
    before update on public.schedules
    for each row execute function public.handle_updated_at();

create trigger set_updated_at_rides
    before update on public.rides
    for each row execute function public.handle_updated_at();

-- ============================================================
-- RELIABILITY SCORE FUNCTION
-- ============================================================

create or replace function public.apply_reliability_impact(
    p_user_id uuid,
    p_impact integer
)
returns void as $$
begin
    update public.users
    set reliability_score = greatest(0, least(100, reliability_score + p_impact))
    where id = p_user_id;
end;
$$ language plpgsql;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table public.users enable row level security;
alter table public.children enable row level security;
alter table public.cars enable row level security;
alter table public.schools enable row level security;
alter table public.school_members enable row level security;
alter table public.pods enable row level security;
alter table public.pod_members enable row level security;
alter table public.schedules enable row level security;
alter table public.rides enable row level security;
alter table public.ride_tracking enable row level security;
alter table public.cancellations enable row level security;

-- Users can read their own data and data of pod members
create policy "Users can read own profile"
    on public.users for select
    using (auth.uid() = id);

create policy "Users can update own profile"
    on public.users for update
    using (auth.uid() = id);

create policy "Users can read pod member profiles"
    on public.users for select
    using (
        id in (
            select pm2.user_id from public.pod_members pm1
            join public.pod_members pm2 on pm1.pod_id = pm2.pod_id
            where pm1.user_id = auth.uid()
        )
    );

-- Children: parents manage their own
create policy "Parents manage own children"
    on public.children for all
    using (parent_id = auth.uid());

-- Cars: parents manage their own
create policy "Parents manage own cars"
    on public.cars for all
    using (parent_id = auth.uid());

-- Schools: anyone can read
create policy "Anyone can read schools"
    on public.schools for select
    using (true);

-- School members
create policy "Members can read school members"
    on public.school_members for select
    using (
        school_id in (
            select school_id from public.school_members where user_id = auth.uid()
        )
    );

create policy "Users can join schools"
    on public.school_members for insert
    with check (user_id = auth.uid());

-- Pods: members can read
create policy "Pod members can read pods"
    on public.pods for select
    using (
        id in (select pod_id from public.pod_members where user_id = auth.uid())
    );

-- Pod members
create policy "Pod members can read members"
    on public.pod_members for select
    using (
        pod_id in (select pod_id from public.pod_members where user_id = auth.uid())
    );

create policy "Users can join pods"
    on public.pod_members for insert
    with check (user_id = auth.uid());

-- Schedules
create policy "Users manage own schedules"
    on public.schedules for all
    using (user_id = auth.uid());

create policy "Pod members can read schedules"
    on public.schedules for select
    using (
        pod_id in (select pod_id from public.pod_members where user_id = auth.uid())
    );

-- Rides: pod members can read, drivers can update
create policy "Pod members can read rides"
    on public.rides for select
    using (
        pod_id in (select pod_id from public.pod_members where user_id = auth.uid())
    );

create policy "Drivers can update own rides"
    on public.rides for update
    using (driver_id = auth.uid());

-- Ride tracking: pod members can read, drivers can insert
create policy "Pod members can read tracking"
    on public.ride_tracking for select
    using (
        ride_id in (
            select r.id from public.rides r
            join public.pod_members pm on r.pod_id = pm.pod_id
            where pm.user_id = auth.uid()
        )
    );

create policy "Drivers can insert tracking"
    on public.ride_tracking for insert
    with check (
        ride_id in (
            select id from public.rides where driver_id = auth.uid() and status = 'active'
        )
    );

-- Cancellations
create policy "Users can create cancellations"
    on public.cancellations for insert
    with check (user_id = auth.uid());

create policy "Pod members can read cancellations"
    on public.cancellations for select
    using (
        ride_id in (
            select r.id from public.rides r
            join public.pod_members pm on r.pod_id = pm.pod_id
            where pm.user_id = auth.uid()
        )
    );

-- ============================================================
-- REALTIME
-- ============================================================

-- Enable realtime for ride tracking and rides
alter publication supabase_realtime add table public.ride_tracking;
alter publication supabase_realtime add table public.rides;
alter publication supabase_realtime add table public.cancellations;
