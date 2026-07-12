import { supabase } from './supabase';
import { MAINTENANCE_STATUS, VEHICLE_STATUS } from '../utils/constants';

export async function getMaintenanceRecords(filters = {}) {
  let query = supabase
    .from('maintenance_logs')
    .select('*, vehicle:vehicles(*)')
    .order('created_at', { ascending: false });
  if (filters.status) query = query.eq('status', filters.status);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

/** Creating a maintenance record auto-flips the vehicle to "In Shop" */
export async function createMaintenanceRecord(record) {
  const { data, error } = await supabase
    .from('maintenance_logs')
    .insert([{ ...record, status: MAINTENANCE_STATUS.OPEN }])
    .select();
  if (error) throw error;

  await supabase
    .from('vehicles')
    .update({ status: VEHICLE_STATUS.IN_SHOP })
    .eq('id', record.vehicle_id);

  return data[0];
}

/** Closing a maintenance record reverts vehicle to Available, unless it's Retired */
export async function closeMaintenanceRecord(recordId) {
  const { data: record, error: rErr } = await supabase
    .from('maintenance_logs')
    .select('*')
    .eq('id', recordId)
    .single();
  if (rErr) throw rErr;

  await supabase
    .from('maintenance_logs')
    .update({ status: MAINTENANCE_STATUS.CLOSED })
    .eq('id', recordId);

  const { data: vehicle } = await supabase
    .from('vehicles')
    .select('status')
    .eq('id', record.vehicle_id)
    .single();

  if (vehicle.status !== VEHICLE_STATUS.RETIRED) {
    await supabase
      .from('vehicles')
      .update({ status: VEHICLE_STATUS.AVAILABLE })
      .eq('id', record.vehicle_id);
  }

  return { ...record, status: MAINTENANCE_STATUS.CLOSED };
}
