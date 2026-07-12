import StatusBadge from "../common/StatusBadge";

export default function TripCard({ trip }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-4 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-lg">
            {trip.source} → {trip.destination}
          </h3>

          <p className="text-sm text-gray-500">
            Vehicle: {trip.vehicle?.registration_number || "-"}
          </p>

          <p className="text-sm text-gray-500">
            Driver: {trip.driver?.name || "-"}
          </p>
        </div>

        <StatusBadge status={trip.status} />
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <span className="font-medium">Cargo:</span>{" "}
          {trip.cargo_weight ?? "-"} kg
        </div>

        <div>
          <span className="font-medium">Planned Distance:</span>{" "}
          {trip.planned_distance ?? "-"} km
        </div>

        <div>
          <span className="font-medium">Revenue:</span>{" "}
          ₹{trip.revenue ?? 0}
        </div>

        <div>
          <span className="font-medium">Fuel Used:</span>{" "}
          {trip.fuel_used ?? "-"} L
        </div>
      </div>
    </div>
  );
}