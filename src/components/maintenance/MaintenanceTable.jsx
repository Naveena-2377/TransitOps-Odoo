import StatusBadge from '../common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/helpers';

export default function MaintenanceTable({ records, onClose }) {
  return (
    <table className="w-full text-sm bg-white rounded-xl shadow-sm border overflow-hidden">
      <thead className="bg-gray-50 text-gray-500 text-left">
        <tr>
          <th className="p-3">Vehicle</th>
          <th className="p-3">Issue Type</th>
          <th className="p-3">Date</th>
          <th className="p-3">Cost</th>
          <th className="p-3">Status</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        {records.map((r) => (
          <tr key={r.id} className="border-t">
            <td className="p-3">{r.vehicle?.registration_number}</td>
            <td className="p-3">{r.issue_type}</td>
            <td className="p-3">{formatDate(r.date)}</td>
            <td className="p-3">{formatCurrency(r.cost)}</td>
            <td className="p-3"><StatusBadge status={r.status} /></td>
            <td className="p-3">
              {r.status === 'Open' && (
                <button onClick={() => onClose(r)} className="text-green-600 hover:underline">Close</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
