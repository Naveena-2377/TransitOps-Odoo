import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '../layouts/DashboardLayout';
import { ROLES } from '../utils/constants';

import Login from '../pages/Login/Login';
import Dashboard from '../pages/Dashboard/Dashboard';
import Vehicles from '../pages/Vehicles/Vehicles';
import Drivers from '../pages/Drivers/Drivers';
import Trips from '../pages/Trips/Trips';
import Maintenance from '../pages/Maintenance/Maintenance';
import FuelExpenses from '../pages/FuelExpenses/FuelExpenses';
import Reports from '../pages/Reports/Reports';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  const ALL_ROLES = [ROLES.FLEET_MANAGER, ROLES.DISPATCHER, ROLES.SAFETY_OFFICER, ROLES.FINANCIAL_ANALYST];
  const FLEET_AND_DISPATCH = [ROLES.FLEET_MANAGER, ROLES.DISPATCHER];
  const FLEET_DISPATCH_SAFETY = [ROLES.FLEET_MANAGER, ROLES.DISPATCHER, ROLES.SAFETY_OFFICER];
  const FLEET_AND_SAFETY = [ROLES.FLEET_MANAGER, ROLES.SAFETY_OFFICER];
  const FLEET_AND_FINANCE = [ROLES.FLEET_MANAGER, ROLES.FINANCIAL_ANALYST];
  const ANALYTICS_ROLES = [ROLES.FLEET_MANAGER, ROLES.SAFETY_OFFICER, ROLES.FINANCIAL_ANALYST];

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        element={
          <ProtectedRoute allowedRoles={ALL_ROLES}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        
        <Route path="/vehicles" element={
          <ProtectedRoute allowedRoles={FLEET_DISPATCH_SAFETY}><Vehicles /></ProtectedRoute>
        } />
        
        <Route path="/drivers" element={
          <ProtectedRoute allowedRoles={FLEET_DISPATCH_SAFETY}><Drivers /></ProtectedRoute>
        } />
        
        <Route path="/trips" element={
          <ProtectedRoute allowedRoles={FLEET_AND_DISPATCH}><Trips /></ProtectedRoute>
        } />
        
        <Route path="/maintenance" element={
          <ProtectedRoute allowedRoles={FLEET_AND_SAFETY}><Maintenance /></ProtectedRoute>
        } />
        
        <Route path="/fuel-expenses" element={
          <ProtectedRoute allowedRoles={FLEET_AND_FINANCE}><FuelExpenses /></ProtectedRoute>
        } />
        
        <Route path="/reports" element={
          <ProtectedRoute allowedRoles={ANALYTICS_ROLES}><Reports /></ProtectedRoute>
        } />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
