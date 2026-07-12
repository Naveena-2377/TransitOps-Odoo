import { useState, useEffect, useCallback } from 'react';
import * as maintenanceService from '../services/maintenanceService';

export function useMaintenance(filters = {}) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const data = await maintenanceService.getMaintenanceRecords(filters);
      setRecords(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { records, loading, error, refetch };
}
