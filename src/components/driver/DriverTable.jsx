import StatusBadge from '../common/StatusBadge';
import { formatDate } from '../../utils/helpers';

export default function DriverTable({ drivers, onEdit, onDelete }) {
  return (
    <table className="w-full text-sm bg-white rounded-xl shadow-sm border overflow-hidden">
      <thead className="bg-gray-50 text-gray-500 text-left">
        <tr>
          <th className="p-3">Name</th>
          <th className="p-3">License No.</th>
          <th className="p-3">License Expiry</th>
          <th className="p-3">Safety Score</th>
          <th className="p-3">Status</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        {drivers.map((d) => (
          <tr key={d.id} className="border-t">
            <td className="p-3 font-medium">{d.name}</td>
            <td className="p-3">{d.license_number}</td>
            <td className="p-3">{formatDate(d.expiry_date)}</td>
            <td className="p-3">{d.safety_score}</td>
            <td className="p-3"><StatusBadge status={d.current_status} /></td>
            <td className="p-3 space-x-2">
              <button onClick={() => onEdit(d)} className="text-blue-600 hover:underline">Edit</button>
              <button onClick={() => onDelete(d)} className="text-red-600 hover:underline">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
