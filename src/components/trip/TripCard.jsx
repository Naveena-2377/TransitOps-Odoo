import StatusBadge from '../common/StatusBadge';

export default function TripCard({ trip }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-4">
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold">{trip.source} → {trip.destination}</p>
          <p className="text-sm text-gray-500">{trip.vehicle?.registration_number} · {trip.driver?.name}</p>
        </div>
        <StatusBadge status={trip.status} />
      </div>
    </div>
  );
}
