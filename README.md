# 🚛 TransitOps — Smart Fleet Management System

A modern Fleet Management System built during an **8-Hour Hackathon** using **React, Supabase, PostgreSQL, and Tailwind CSS**.

TransitOps helps logistics companies efficiently manage **vehicles, drivers, trips, maintenance, fuel consumption, expenses, and analytics** through a secure **Role-Based Access Control (RBAC)** system.

---

# 🚀 Tech Stack

- **Frontend:** React + Vite
- **Styling:** Tailwind CSS
- **Backend:** Supabase
- **Database:** PostgreSQL
- **Authentication:** Supabase Auth
- **Routing:** React Router
- **State Management:** React Context
- **Charts:** Recharts

---
# 👥 Team Responsibilities

| Member | Responsibility |
|---------|----------------|
| **Person 1 KAMESHWAR M ** | Authentication, Supabase, RBAC, Context, Routing, Services, Shared Layout, Final Integration |
| **Person 2 NAVEENA B (Team Lead)** | Vehicle Management & Driver Management |
| **Person 3 MAGESH ANAND U ** | Trip Management & Maintenance |
| **Person 4 PAVITHRA M ** | Dashboard, Analytics & Reports |
---
## 🔑 Demo Access

Demo credentials for evaluation are available in:

```
docs/demo-credentials.md
```

These accounts are intended for hackathon judges to explore the application with different user roles.
# ⚙️ Getting Started

## 1. Clone Repository
```bash
git clone <repository-url>
cd TransitOps
```
---

## 2. Install Dependencies
```bash
npm install
```
---

## 3. Configure Environment Variables
Copy
```bash
cp .env.example .env
```
or create a `.env` file manually.
Add
```env
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```
---
## 4. Setup Supabase
- Create a Supabase Project
- Open SQL Editor
- Execute the official schema located at
```
docs/schema.sql
```
This is the **official database schema** for the project.
---
## 5. Run the Application
```bash
npm run dev
```
Application runs at
```
http://localhost:5173
```
---

# 📂 Project Structure

```
src/
│
├── components/      # Reusable UI Components
├── pages/           # Route Screens
├── services/        # Supabase + Business Logic
├── hooks/           # Data Fetching Hooks
├── context/         # Authentication Context
├── layouts/         # Dashboard Layout
├── routes/          # Protected Routes + RBAC
├── utils/           # Constants, Validators, Helpers
│
├── App.jsx
└── main.jsx
```

---

# 🔐 Role Based Access Control

The application supports four roles.

- Fleet Manager
- Dispatcher
- Safety Officer
- Financial Analyst

Permissions are managed using **Supabase Authentication** and **Role-Based Access Control (RBAC).**

---

# 🗄️ Database

The official schema is located in

```
docs/schema.sql
```

---

# 🔒 Row Level Security (RLS)

RLS is enabled on all project tables.

Policies exist for

- profiles
- vehicles
- drivers
- trips
- maintenance
- fuel_logs
- expenses

During the hackathon, authenticated users are allowed to access project data.

---

# 🧠 Core Business Logic

All business logic lives inside the **Service Layer**.

Never place business logic inside React components.

Examples

### Trip Service

- dispatchTrip()
- completeTrip()
- cancelTrip()

Automatically updates

- Vehicle Status
- Driver Status

---

### Maintenance Service

- createMaintenanceRecord()
- closeMaintenanceRecord()

Automatically updates vehicle maintenance status.

Always use service functions instead of directly modifying database records from UI components.

---

# 📌 Status Enums

## Vehicle

- Available
- On Trip
- In Shop
- Retired

---

## Driver

- Available
- On Trip
- Off Duty
- Suspended

---

## Trip

- Draft
- Dispatched
- Completed
- Cancelled

---

## Maintenance

- Open
- Closed

---


## Example Commit

```bash
git add .

git commit -m "Completed Vehicle CRUD"

git push origin feature/vehicles
```

---

# 📁 Module Ownership

| Folder | Owner |
|----------|---------|
| context | Person 1 |
| layouts | Person 1 |
| routes | Person 1 |
| services | Person 1 |
| pages/Vehicle | Person 2 |
| pages/Driver | Person 2 |
| pages/Trips | Person 3 |
| pages/Maintenance | Person 3 |
| pages/Dashboard | Person 4 |

---

# 🚀 Features

### Authentication

- Login
- Logout
- Session Management
- RBAC

---

### Fleet Management

- Vehicle CRUD
- Driver CRUD
- Vehicle Status Tracking

---

### Trip Management

- Create Trip
- Dispatch Trip
- Complete Trip
- Trip History

---

### Maintenance

- Maintenance Records
- Service Tracking

---

### Expenses

- Fuel Logs
- Expense Tracking

---

### Dashboard

- KPI Cards
- Analytics
- Charts
- Reports

---

# 🔮 Future Enhancements

- Live GPS Tracking
- Route Optimization
- AI Predictive Maintenance
- Fuel Consumption Prediction
- Driver Performance Analytics
- Push Notifications
- QR Inspection System
- Mobile Application

---


# 🏆 Project Goal

Build a scalable Fleet Management System demonstrating

- Clean Architecture
- Team Collaboration
- Role-Based Security
- Modular Development
- Real-Time Fleet Operations

---

## 👨‍💻 Developed during an 8-Hour Hackathon 🚀
