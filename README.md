# TransitOps — Smart Transport Operations Platform

Fleet management web app: vehicles, drivers, trips, maintenance, fuel/expense tracking, and reports — with automatic status transitions enforced at the service layer.

## Tech Stack
- React + Vite
- Tailwind CSS
- Supabase (Auth + Postgres DB)
- React Router

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up Supabase**
   - Create a free project at https://supabase.com
   - Go to Project Settings → API, copy your Project URL and anon public key
   - Copy `.env.example` to `.env` and paste in your credentials:
     ```bash
     cp .env.example .env
     ```

3. **Create database tables**
   Run the SQL schema (see `/docs/schema.sql` if provided, or ask the team lead) in the Supabase SQL editor. Required tables: `vehicles`, `drivers`, `trips`, `maintenance_logs`, `fuel_logs`, `expenses`.

4. **Run the dev server**
   ```bash
   npm run dev
   ```
   App runs at `http://localhost:5173`

## Project Structure

```
src/
├── components/     # Reusable UI components, grouped by entity
├── pages/          # Full screens (one folder per route)
├── services/        # ALL Supabase calls + core business logic live here
├── hooks/           # Data-fetching hooks per entity
├── context/         # AuthContext for global user/role state
├── layouts/         # DashboardLayout (sidebar + topnav wrapper)
├── routes/          # AppRoutes + ProtectedRoute (RBAC)
└── utils/           # constants.js (status enums), validators.js, helpers.js
```

## Core Business Logic (important!)

All automatic status transitions live in the **service layer**, not in components:

- `services/tripService.js` — `dispatchTrip()`, `completeTrip()`, `cancelTrip()` auto-flip vehicle + driver status
- `services/maintenanceService.js` — `createMaintenanceRecord()` / `closeMaintenanceRecord()` auto-flip vehicle status

**Do not duplicate this logic in UI components.** If a new screen needs to change a trip/vehicle/driver status, call the existing service function.

## Team Workflow

1. `git pull origin main` before starting work each session
2. Each person owns a clear area (e.g., Vehicles, Trips, Reports) to avoid merge conflicts
3. Commit small, commit often
4. Push regularly — don't wait until the end

## Status Enums (see `utils/constants.js`)

- **Vehicle**: Available, On Trip, In Shop, Retired
- **Driver**: Available, On Trip, Off Duty, Suspended
- **Trip**: Draft, Dispatched, Completed, Cancelled
- **Maintenance**: Open, Closed
