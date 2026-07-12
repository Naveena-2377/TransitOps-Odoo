import StatusBadge from '../common/StatusBadge';

export default function VehicleCard({ vehicle }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-4">
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold">{vehicle.registration_number}</p>
          <p className="text-sm text-gray-500">{vehicle.model}</p>
        </div>
        <StatusBadge status={vehicle.current_status} />
      </div>
    </div>
  );
}
