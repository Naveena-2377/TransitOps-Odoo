import { supabase } from './supabase';
import { calcFuelEfficiency, calcROI, calcOperationalCost } from '../utils/helpers';

/** Builds per-vehicle report data: fuel efficiency, operational cost, ROI */
export async function getVehicleReportData() {
  const { data: vehicles, error: vErr } = await supabase.from('vehicles').select('*');
  if (vErr) throw vErr;

  const { data: fuelLogs, error: fErr } = await supabase.from('fuel_logs').select('*');
  if (fErr) throw fErr;

  const { data: maintenanceLogs, error: mErr } = await supabase
    .from('maintenance')
    .select('*');
  if (mErr) throw mErr;

  const { data: trips, error: tErr } = await supabase
    .from('trips')
    .select('*')
    .eq('status', 'Completed');
  if (tErr) throw tErr;

  return vehicles.map((vehicle) => {
    const vFuelLogs = fuelLogs.filter((f) => f.vehicle_id === vehicle.id);
    const vMaintenance = maintenanceLogs.filter((m) => m.vehicle_id === vehicle.id);
    const vTrips = trips.filter((t) => t.vehicle_id === vehicle.id);

    const totalFuelCost = vFuelLogs.reduce((sum, f) => sum + Number(f.cost || 0), 0);
    const totalFuelLiters = vFuelLogs.reduce((sum, f) => sum + Number(f.liters || 0), 0);
    const totalMaintenanceCost = vMaintenance.reduce((sum, m) => sum + Number(m.cost || 0), 0);
    const totalDistance = vTrips.reduce((sum, t) => sum + Number(t.planned_distance || 0), 0);
    const totalRevenue = vTrips.reduce((sum, t) => sum + Number(t.revenue || 0), 0);

    return {
      vehicle,
      fuelEfficiency: calcFuelEfficiency(totalDistance, totalFuelLiters),
      operationalCost: calcOperationalCost(totalFuelCost, totalMaintenanceCost),
      roi: calcROI(totalRevenue, totalMaintenanceCost, totalFuelCost, vehicle.acquisition_cost),
    };
  });
}

/** Fleet-wide utilization % = vehicles On Trip / total active (non-retired) vehicles */
export async function getFleetUtilization() {
  const { data: vehicles, error } = await supabase.from('vehicles').select('current_status');
  if (error) throw error;

  const active = vehicles.filter((v) => v.current_status !== 'Retired');
  const onTrip = active.filter((v) => v.current_status === 'On Trip');
  if (active.length === 0) return 0;
  return ((onTrip.length / active.length) * 100).toFixed(1);
}