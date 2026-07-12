import { supabase } from './supabase';
import { VEHICLE_STATUS } from '../utils/constants';

export async function getVehicles(filters = {}) {
  let query = supabase.from('vehicles').select('*').order('created_at', { ascending: false });
  if (filters.status) query = query.eq('current_status', filters.status);
  if (filters.type) query = query.eq('vehicle_type', filters.type);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getAvailableVehicles() {
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('current_status', VEHICLE_STATUS.AVAILABLE);
  if (error) throw error;
  return data;
}

export async function createVehicle(vehicle) {
  const { data, error } = await supabase
    .from('vehicles')
    .insert([{ ...vehicle, current_status: VEHICLE_STATUS.AVAILABLE }])
    .select();
  if (error) throw error;
  return data[0];
}

export async function updateVehicle(id, updates) {
  const { data, error } = await supabase.from('vehicles').update(updates).eq('id', id).select();
  if (error) throw error;
  return data[0];
}

export async function updateVehicleStatus(id, status) {
  return updateVehicle(id, { current_status: status });
}

export async function deleteVehicle(id) {
  const { error } = await supabase.from('vehicles').delete().eq('id', id);
  if (error) throw error;
}
