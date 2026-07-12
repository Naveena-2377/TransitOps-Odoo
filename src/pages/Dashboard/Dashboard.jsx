import { useDashboard } from '../../hooks/useDashboard';
import StatsCard from '../../components/dashboard/StatsCard';
import Loader from '../../components/common/Loader';

export default function Dashboard() {
  const { stats, loading } = useDashboard();

  if (loading) return <Loader text="Loading dashboard..." />;

  const cards = [
    { label: 'Active Vehicles', value: stats.activeVehicles },
    { label: 'Available Vehicles', value: stats.availableVehicles },
    { label: 'Vehicles in Maintenance', value: stats.vehiclesInMaintenance },
    { label: 'Active Trips', value: stats.activeTrips },
    { label: 'Pending Trips', value: stats.pendingTrips },
    { label: 'Drivers On Duty', value: stats.driversOnDuty },
    { label: 'Fleet Utilization', value: `${stats.fleetUtilization}%` },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((c) => (
          <StatsCard key={c.label} label={c.label} value={c.value} />
        ))}
      </div>
    </div>
  );
}
