import { supabase } from './supabase';

export async function getExpenses(filters = {}) {
  let query = supabase
    .from('expenses')
    .select('*, vehicle:vehicles(*)')
    .order('date', { ascending: false });
  if (filters.vehicleId) query = query.eq('vehicle_id', filters.vehicleId);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function createExpense(expense) {
  const { data, error } = await supabase.from('expenses').insert([expense]).select();
  if (error) throw error;
  return data[0];
}
