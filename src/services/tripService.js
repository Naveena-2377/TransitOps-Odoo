import { supabase } from './supabase';
import { TRIP_STATUS, VEHICLE_STATUS, DRIVER_STATUS } from '../utils/constants';
import { isCargoWithinCapacity } from '../utils/validators';

/**
 * THIS FILE OWNS THE CORE BUSINESS LOGIC OF THE APP.
 * Every trip status change here also updates the linked vehicle + driver status.
 * Keep this logic here, not in components, so it stays consistent everywhere.
 */

export async function getTrips(filters = {}) {
  let query = supabase
    .from('trips')
    .select('*, vehicle:vehicles(*), driver:drivers(*)')
    .order('created_at', { ascending: false });
  if (filters.status) query = query.eq('status', filters.status);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

/** Create a trip in Draft status. Validates cargo weight against vehicle capacity. */
export async function createTrip(trip) {
  const { data: vehicle, error: vErr } = await supabase
    .from('vehicles')
    .select('max_capacity')
    .eq('id', trip.vehicle_id)
    .single();
  if (vErr) throw vErr;

  if (!isCargoWithinCapacity(trip.cargo_weight, vehicle.max_capacity)) {
    throw new Error('Cargo weight exceeds vehicle max load capacity');
  }

  const { data, error } = await supabase
    .from('trips')
    .insert([{ ...trip, status: TRIP_STATUS.DRAFT }])
    .select();
  if (error) throw error;
  return data[0];
}

/** Dispatch a trip: trip -> Dispatched, vehicle -> On Trip, driver -> On Trip */
export async function dispatchTrip(tripId) {
  const { data: trip, error: tErr } = await supabase
    .from('trips')
    .select('*')
    .eq('id', tripId)
    .single();
  if (tErr) throw tErr;

  // Guard: vehicle & driver must currently be Available
  const [{ data: vehicle }, { data: driver }] = await Promise.all([
    supabase.from('vehicles').select('current_status').eq('id', trip.vehicle_id).single(),
    supabase.from('drivers').select('current_status').eq('id', trip.driver_id).single(),
  ]);

  if (vehicle.current_status !== VEHICLE_STATUS.AVAILABLE) {
    throw new Error('Vehicle is not available for dispatch');
  }
  if (driver.current_status !== DRIVER_STATUS.AVAILABLE) {
    throw new Error('Driver is not available for dispatch');
  }

  await Promise.all([
    supabase.from('trips').update({ status: TRIP_STATUS.DISPATCHED }).eq('id', tripId),
    supabase.from('vehicles').update({ current_status: VEHICLE_STATUS.ON_TRIP }).eq('id', trip.vehicle_id),
    supabase.from('drivers').update({ current_status: DRIVER_STATUS.ON_TRIP }).eq('id', trip.driver_id),
  ]);

  return { ...trip, status: TRIP_STATUS.DISPATCHED };
}

/** Complete a trip: trip -> Completed, vehicle -> Available, driver -> Available */
export async function completeTrip(tripId, { finalOdometer, fuelConsumed } = {}) {
  const { data: trip, error: tErr } = await supabase
    .from('trips')
    .select('*')
    .eq('id', tripId)
    .single();
  if (tErr) throw tErr;

  await Promise.all([
    supabase
      .from('trips')
      .update({ status: TRIP_STATUS.COMPLETED, final_odometer: finalOdometer, fuel_consumed: fuelConsumed })
      .eq('id', tripId),
    supabase.from('vehicles').update({ current_status: VEHICLE_STATUS.AVAILABLE }).eq('id', trip.vehicle_id),
    supabase.from('drivers').update({ current_status: DRIVER_STATUS.AVAILABLE }).eq('id', trip.driver_id),
  ]);

  return { ...trip, status: TRIP_STATUS.COMPLETED };
}



/** Cancel a dispatched trip: trip -> Cancelled, vehicle -> Available, driver -> Available */
export async function cancelTrip(tripId) {
  const { data: trip, error: tErr } = await supabase
    .from('trips')
    .select('*')
    .eq('id', tripId)
    .single();
  if (tErr) throw tErr;

  await Promise.all([
    supabase.from('trips').update({ status: TRIP_STATUS.CANCELLED }).eq('id', tripId),
    supabase.from('vehicles').update({ current_status: VEHICLE_STATUS.AVAILABLE }).eq('id', trip.vehicle_id),
    supabase.from('drivers').update({ current_status: DRIVER_STATUS.AVAILABLE }).eq('id', trip.driver_id),
  ]);

  return { ...trip, status: TRIP_STATUS.CANCELLED };
}
 