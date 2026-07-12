import { supabase } from './supabase';
import { DRIVER_STATUS } from '../utils/constants';
import { isLicenseValid } from '../utils/validators';

export async function getDrivers(filters = {}) {
  let query = supabase.from('drivers').select('*').order('created_at', { ascending: false });
  if (filters.status) query = query.eq('status', filters.status);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getAssignableDrivers() {
  const { data, error } = await supabase
    .from('drivers')
    .select('*')
    .eq('status', DRIVER_STATUS.AVAILABLE);
  if (error) throw error;
  // filter out expired licenses client-side (or move to a DB view later)
  return (data || []).filter((d) => isLicenseValid(d.license_expiry_date));
}

export async function createDriver(driver) {
  const { data, error } = await supabase
    .from('drivers')
    .insert([{ ...driver, status: DRIVER_STATUS.AVAILABLE }])
    .select();
  if (error) throw error;
  return data[0];
}

export async function updateDriver(id, updates) {
  const { data, error } = await supabase.from('drivers').update(updates).eq('id', id).select();
  if (error) throw error;
  return data[0];
}

export async function updateDriverStatus(id, status) {
  return updateDriver(id, { status });
}

export async function deleteDriver(id) {
  const { error } = await supabase.from('drivers').delete().eq('id', id);
  if (error) throw error;
}
