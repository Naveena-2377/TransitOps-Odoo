import { formatCurrency, formatDate } from '../../utils/helpers';

export default function FuelLogTable({ logs }) {
  return (
    <table className="w-full text-sm bg-white rounded-xl shadow-sm border overflow-hidden">
      <thead className="bg-gray-50 text-gray-500 text-left">
        <tr>
          <th className="p-3">Date</th>
          <th className="p-3">Vehicle</th>
          <th className="p-3">Liters</th>
          <th className="p-3">Cost</th>
        </tr>
      </thead>
      <tbody>
        {logs.map((l) => (
          <tr key={l.id} className="border-t">
            <td className="p-3">{formatDate(l.date)}</td>
            <td className="p-3">{l.vehicle?.registration_number}</td>
            <td className="p-3">{l.liters} L</td>
            <td className="p-3">{formatCurrency(l.cost)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
