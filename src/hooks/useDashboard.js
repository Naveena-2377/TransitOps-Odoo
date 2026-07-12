import { useState, useEffect, useCallback } from 'react';
import * as vehicleService from '../services/vehicleService';
import * as driverService from '../services/driverService';
import * as tripService from '../services/tripService';
import { VEHICLE_STATUS, DRIVER_STATUS, TRIP_STATUS } from '../utils/constants';

export function useDashboard() {
  const [stats, setStats] = useState({
    activeVehicles: 0,
    availableVehicles: 0,
    vehiclesInMaintenance: 0,
    activeTrips: 0,
    pendingTrips: 0,
    driversOnDuty: 0,
    fleetUtilization: 0,
  });
  const [loading, setLoading] = useState(true);

  const refetch = useCallback(async () => {
    setLoading(true);
    const [vehicles, drivers, trips] = await Promise.all([
      vehicleService.getVehicles(),
      driverService.getDrivers(),
      tripService.getTrips(),
    ]);

    const activeVehicles = vehicles.filter((v) => v.current_status !== VEHICLE_STATUS.RETIRED);
    const availableVehicles = vehicles.filter((v) => v.current_status === VEHICLE_STATUS.AVAILABLE);
    const vehiclesInMaintenance = vehicles.filter((v) => v.current_status === VEHICLE_STATUS.IN_SHOP);
    const activeTrips = trips.filter((t) => t.status === TRIP_STATUS.DISPATCHED);
    const pendingTrips = trips.filter((t) => t.status === TRIP_STATUS.DRAFT);
    const driversOnDuty = drivers.filter((d) => d.current_status === DRIVER_STATUS.ON_TRIP);
    const onTripVehicles = vehicles.filter((v) => v.current_status === VEHICLE_STATUS.ON_TRIP);

    setStats({
      activeVehicles: activeVehicles.length,
      availableVehicles: availableVehicles.length,
      vehiclesInMaintenance: vehiclesInMaintenance.length,
      activeTrips: activeTrips.length,
      pendingTrips: pendingTrips.length,
      driversOnDuty: driversOnDuty.length,
      fleetUtilization: activeVehicles.length
        ? ((onTripVehicles.length / activeVehicles.length) * 100).toFixed(1)
        : 0,
    });
    setLoading(false);
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { stats, loading, refetch };
}