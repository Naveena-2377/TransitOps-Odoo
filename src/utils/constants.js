// Single source of truth for all status/role enums used across the app

export const VEHICLE_STATUS = {
  AVAILABLE: 'Available',
  ON_TRIP: 'On Trip',
  IN_SHOP: 'In Shop',
  RETIRED: 'Retired',
};

export const DRIVER_STATUS = {
  AVAILABLE: 'Available',
  ON_TRIP: 'On Trip',
  OFF_DUTY: 'Off Duty',
  SUSPENDED: 'Suspended',
};

export const TRIP_STATUS = {
  DRAFT: 'Draft',
  DISPATCHED: 'Dispatched',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

export const MAINTENANCE_STATUS = {
  ACTIVE: 'Active',
  CLOSED: 'Closed',
};

export const ROLES = {
  FLEET_MANAGER: 'Fleet Manager',
  DISPATCHER: 'Dispatcher',
  SAFETY_OFFICER: 'Safety Officer',
  FINANCIAL_ANALYST: 'Financial Analyst',
};

// Badge colors for StatusBadge.jsx (Tailwind classes)
export const STATUS_COLORS = {
  [VEHICLE_STATUS.AVAILABLE]: 'bg-green-100 text-green-700',
  [VEHICLE_STATUS.ON_TRIP]: 'bg-orange-100 text-orange-700',
  [VEHICLE_STATUS.IN_SHOP]: 'bg-red-100 text-red-700',
  [VEHICLE_STATUS.RETIRED]: 'bg-gray-100 text-gray-600',
  [DRIVER_STATUS.OFF_DUTY]: 'bg-gray-100 text-gray-600',
  [DRIVER_STATUS.SUSPENDED]: 'bg-red-100 text-red-700',
  [TRIP_STATUS.DRAFT]: 'bg-gray-100 text-gray-600',
  [TRIP_STATUS.DISPATCHED]: 'bg-blue-100 text-blue-700',
  [TRIP_STATUS.COMPLETED]: 'bg-green-100 text-green-700',
  [TRIP_STATUS.CANCELLED]: 'bg-red-100 text-red-700',
};
