import { useState, useEffect, useCallback } from 'react';
import * as fuelService from '../services/fuelService';
import * as expenseService from '../services/expenseService';

export function useFuelExpenses(filters = {}) {
  const [fuelLogs, setFuelLogs] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const [fuel, exp] = await Promise.all([
        fuelService.getFuelLogs(filters),
        expenseService.getExpenses(filters),
      ]);
      setFuelLogs(fuel);
      setExpenses(exp);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { fuelLogs, expenses, loading, error, refetch };
}
