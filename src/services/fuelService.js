import { supabase } from './supabase';

export async function getFuelLogs(filters = {}) {
  let query = supabase
    .from('fuel_logs')
    .select('*, vehicle:vehicles(*)')
    .order('date', { ascending: false });
  if (filters.vehicleId) query = query.eq('vehicle_id', filters.vehicleId);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function createFuelLog(log) {
  const { data, error } = await supabase.from('fuel_logs').insert([log]).select();
  if (error) throw error;
  return data[0];
}
