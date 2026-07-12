import StatusBadge from '../common/StatusBadge';

export default function DriverCard({ driver }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-4">
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold">{driver.name}</p>
          <p className="text-sm text-gray-500">{driver.license_number}</p>
        </div>
        <StatusBadge status={driver.current_status} />
      </div>
    </div>
  );
}
