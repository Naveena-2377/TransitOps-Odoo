-- ============================
-- TransitOps Official Database Schema
-- Source of Truth
-- DO NOT MODIFY WITHOUT TEAM APPROVAL
-- ============================

create table profiles (

    id uuid primary key
        references auth.users(id)
        on delete cascade,

    name text not null,

    role text not null
        check (
            role in (
                'Fleet Manager',
                'Dispatcher',
                'Safety Officer',
                'Financial Analyst'
            )
        ),

    created_at timestamp default now()
);

create table vehicles (

    id uuid primary key default gen_random_uuid(),

    registration_number text unique not null,

    model text not null,

    vehicle_type text not null,

    max_capacity numeric not null,

    odometer numeric default 0,

    acquisition_cost numeric default 0,

    current_status text default 'Available'
        check (
            current_status in (
                'Available',
                'On Trip',
                'In Shop',
                'Retired'
            )
        ),

    created_by uuid
        references profiles(id),

    created_at timestamp default now()
);

create table drivers (

    id uuid primary key default gen_random_uuid(),

    name text not null,

    license_number text unique not null,

    license_category text,

    expiry_date date,

    contact_number text,

    safety_score integer default 100,

    current_status text default 'Available'
        check (
            current_status in (
                'Available',
                'On Trip',
                'Off Duty',
                'Suspended'
            )
        ),

    created_at timestamp default now()
);

create table trips (

    id uuid primary key default gen_random_uuid(),

    vehicle_id uuid references vehicles(id),

    driver_id uuid references drivers(id),

    source text,

    destination text,

    cargo_weight numeric,

    planned_distance numeric,

    actual_distance numeric,

    fuel_used numeric,

    revenue numeric default 0,

    status text default 'Draft'
        check (
            status in (
                'Draft',
                'Dispatched',
                'Completed',
                'Cancelled'
            )
        ),

    dispatched_at timestamp,

    completed_at timestamp,

    created_by uuid references profiles(id),

    created_at timestamp default now()
);

create table maintenance (

    id uuid primary key default gen_random_uuid(),

    vehicle_id uuid references vehicles(id),

    title text,

    description text,

    cost numeric,

    status text default 'Active'
        check (
            status in (
                'Active',
                'Closed'
            )
        ),

    started_at timestamp default now(),

    closed_at timestamp
);

create table fuel_logs (

    id uuid primary key default gen_random_uuid(),

    vehicle_id uuid references vehicles(id),

    liters numeric,

    cost numeric,

    log_date date default current_date
);

create table expenses (

    id uuid primary key default gen_random_uuid(),

    vehicle_id uuid references vehicles(id),

    expense_type text,

    amount numeric,

    expense_date date default current_date
);
