import StatusBadge from '../common/StatusBadge';

export default function TripTable({ trips, onDispatch, onComplete, onCancel }) {
  return (
    <table className="w-full text-sm bg-white rounded-xl shadow-sm border overflow-hidden">
      <thead className="bg-gray-50 text-gray-500 text-left">
        <tr>
          <th className="p-3">Vehicle</th>
          <th className="p-3">Driver</th>
          <th className="p-3">From</th>
          <th className="p-3">To</th>
          <th className="p-3">Cargo</th>
          <th className="p-3">Status</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        {trips.map((t) => (
          <tr key={t.id} className="border-t">
            <td className="p-3">{t.vehicle?.registration_number}</td>
            <td className="p-3">{t.driver?.name}</td>
            <td className="p-3">{t.source}</td>
            <td className="p-3">{t.destination}</td>
            <td className="p-3">{t.cargo_weight} kg</td>
            <td className="p-3"><StatusBadge status={t.status} /></td>
            <td className="p-3 space-x-2">
              {t.status === 'Draft' && (
                <button onClick={() => onDispatch(t)} className="text-blue-600 hover:underline">Dispatch</button>
              )}
              {t.status === 'Dispatched' && (
                <>
                  <button onClick={() => onComplete(t)} className="text-green-600 hover:underline">Complete</button>
                  <button onClick={() => onCancel(t)} className="text-red-600 hover:underline">Cancel</button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
