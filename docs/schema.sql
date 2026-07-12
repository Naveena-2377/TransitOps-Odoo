-- TransitOps Database Schema
-- Run this in Supabase SQL Editor (Project > SQL Editor > New Query)

-- VEHICLES
create table vehicles (
  id uuid primary key default gen_random_uuid(),
  registration_number text unique not null,
  name text not null,
  type text not null,
  max_load_capacity numeric not null,
  odometer numeric default 0,
  acquisition_cost numeric default 0,
  status text not null default 'Available'
    check (status in ('Available', 'On Trip', 'In Shop', 'Retired')),
  region text,
  created_at timestamptz default now()
);

-- DRIVERS
create table drivers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  license_number text unique not null,
  license_category text,
  license_expiry_date date not null,
  contact_number text,
  safety_score numeric default 100,
  status text not null default 'Available'
    check (status in ('Available', 'On Trip', 'Off Duty', 'Suspended')),
  created_at timestamptz default now()
);

-- TRIPS
create table trips (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  destination text not null,
  vehicle_id uuid references vehicles(id) not null,
  driver_id uuid references drivers(id) not null,
  cargo_weight numeric not null,
  planned_distance numeric not null,
  final_odometer numeric,
  fuel_consumed numeric,
  revenue numeric default 0,
  status text not null default 'Draft'
    check (status in ('Draft', 'Dispatched', 'Completed', 'Cancelled')),
  created_at timestamptz default now()
);

-- MAINTENANCE LOGS
create table maintenance_logs (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references vehicles(id) not null,
  issue_type text not null,
  description text,
  priority text default 'Medium',
  date date not null,
  cost numeric default 0,
  status text not null default 'Open'
    check (status in ('Open', 'Closed')),
  created_at timestamptz default now()
);

-- FUEL LOGS
create table fuel_logs (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references vehicles(id) not null,
  liters numeric not null,
  cost numeric not null,
  date date not null,
  created_at timestamptz default now()
);

-- EXPENSES
create table expenses (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references vehicles(id) not null,
  type text not null,
  cost numeric not null,
  date date not null,
  created_at timestamptz default now()
);

-- Enable Row Level Security (recommended even for hackathon demos)
alter table vehicles enable row level security;
alter table drivers enable row level security;
alter table trips enable row level security;
alter table maintenance_logs enable row level security;
alter table fuel_logs enable row level security;
alter table expenses enable row level security;

-- Simple policy: any authenticated user can read/write (fine for hackathon scope)
create policy "Allow all for authenticated users" on vehicles for all using (auth.role() = 'authenticated');
create policy "Allow all for authenticated users" on drivers for all using (auth.role() = 'authenticated');
create policy "Allow all for authenticated users" on trips for all using (auth.role() = 'authenticated');
create policy "Allow all for authenticated users" on maintenance_logs for all using (auth.role() = 'authenticated');
create policy "Allow all for authenticated users" on fuel_logs for all using (auth.role() = 'authenticated');
create policy "Allow all for authenticated users" on expenses for all using (auth.role() = 'authenticated');
