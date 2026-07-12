import StatusBadge from '../common/StatusBadge';

export default function VehicleTable({ vehicles, onEdit, onDelete }) {
  return (
    <table className="w-full text-sm bg-white rounded-xl shadow-sm border overflow-hidden">
      <thead className="bg-gray-50 text-gray-500 text-left">
        <tr>
          <th className="p-3">Reg. Number</th>
          <th className="p-3">Model</th>
          <th className="p-3">Type</th>
          <th className="p-3">Max Capacity</th>
          <th className="p-3">Odometer</th>
          <th className="p-3">Status</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        {vehicles.map((v) => (
          <tr key={v.id} className="border-t">
            <td className="p-3 font-medium">{v.registration_number}</td>
            <td className="p-3">{v.model}</td>
            <td className="p-3">{v.vehicle_type}</td>
            <td className="p-3">{v.max_capacity} kg</td>
            <td className="p-3">{v.odometer} km</td>
            <td className="p-3"><StatusBadge status={v.current_status} /></td>
            <td className="p-3 space-x-2">
              <button onClick={() => onEdit(v)} className="text-blue-600 hover:underline">Edit</button>
              <button onClick={() => onDelete(v)} className="text-red-600 hover:underline">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
