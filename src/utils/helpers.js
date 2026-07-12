export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount || 0);
}

export function formatDate(dateString) {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/** Fuel Efficiency = Distance / Fuel (km/l) */
export function calcFuelEfficiency(distanceKm, fuelLiters) {
  if (!fuelLiters || fuelLiters === 0) return 0;
  return (distanceKm / fuelLiters).toFixed(2);
}

/** Vehicle ROI = (Revenue - (Maintenance + Fuel)) / Acquisition Cost */
export function calcROI(revenue, maintenanceCost, fuelCost, acquisitionCost) {
  if (!acquisitionCost || acquisitionCost === 0) return 0;
  const roi = ((revenue - (maintenanceCost + fuelCost)) / acquisitionCost) * 100;
  return roi.toFixed(1);
}

/** Fleet Utilization = (vehicles On Trip / total active vehicles) * 100 */
export function calcFleetUtilization(onTripCount, totalActiveCount) {
  if (!totalActiveCount) return 0;
  return ((onTripCount / totalActiveCount) * 100).toFixed(1);
}

/** Total Operational Cost per vehicle = Fuel + Maintenance */
export function calcOperationalCost(fuelCost, maintenanceCost) {
  return Number(fuelCost || 0) + Number(maintenanceCost || 0);
}
