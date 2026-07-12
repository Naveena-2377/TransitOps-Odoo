import { useDashboard } from '../../hooks/useDashboard';
import StatsCard from '../../components/dashboard/StatsCard';
import Loader from '../../components/common/Loader';
import DashboardChart from '../../components/DashboardChart';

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
      <h2 className="text-3xl font-bold mb-2">Dashboard</h2>
      <p className="text-gray-500 mb-8">Welcome to TransitOps Fleet Management System</p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => (
          <StatsCard key={c.label} label={c.label} value={c.value} />
        ))}
      </div>

      <div className="p-6 bg-white rounded-lg shadow mb-8">
        <DashboardChart />
      </div>
    </div>
  );
}