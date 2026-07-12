import StatusBadge from "../common/StatusBadge";

export default function TripTable({
  trips,
  onDispatch,
  onComplete,
  onCancel,
}) {
  return (
    <table className="w-full text-sm bg-white rounded-xl shadow-sm border overflow-hidden">
      <thead className="bg-gray-50 text-gray-500 text-left">
        <tr>
          <th className="p-3">Vehicle</th>
          <th className="p-3">Driver</th>
          <th className="p-3">Source</th>
          <th className="p-3">Destination</th>
          <th className="p-3">Cargo</th>
          <th className="p-3">Distance</th>
          <th className="p-3">Revenue</th>
          <th className="p-3">Status</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>

      <tbody>
        {trips.map((trip) => (
          <tr key={trip.id} className="border-t">

            <td className="p-3">
              {trip.vehicle?.registration_number || "-"}
            </td>

            <td className="p-3">
              {trip.driver?.name || "-"}
            </td>

            <td className="p-3">
              {trip.source}
            </td>

            <td className="p-3">
              {trip.destination}
            </td>

            <td className="p-3">
              {trip.cargo_weight} kg
            </td>

            <td className="p-3">
              {trip.planned_distance} km
            </td>

            <td className="p-3">
              ₹{trip.revenue ?? 0}
            </td>

            <td className="p-3">
              <StatusBadge status={trip.status} />
            </td>

            <td className="p-3 space-x-2">

              {trip.status === "Draft" && (
                <button
                  onClick={() => onDispatch(trip)}
                  className="text-blue-600 hover:underline"
                >
                  Dispatch
                </button>
              )}

              {trip.status === "Dispatched" && (
                <>
                  <button
                    onClick={() => onComplete(trip)}
                    className="text-green-600 hover:underline"
                  >
                    Complete
                  </button>

                  <button
                    onClick={() => onCancel(trip)}
                    className="text-red-600 hover:underline"
                  >
                    Cancel
                  </button>
                </>
              )}

            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}