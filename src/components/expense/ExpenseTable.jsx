import { formatCurrency, formatDate } from '../../utils/helpers';

export default function ExpenseTable({ expenses }) {
  return (
    <table className="w-full text-sm bg-white rounded-xl shadow-sm border overflow-hidden">
      <thead className="bg-gray-50 text-gray-500 text-left">
        <tr>
          <th className="p-3">Date</th>
          <th className="p-3">Vehicle</th>
          <th className="p-3">Type</th>
          <th className="p-3">Cost</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((e) => (
          <tr key={e.id} className="border-t">
            <td className="p-3">{formatDate(e.date)}</td>
            <td className="p-3">{e.vehicle?.registration_number}</td>
            <td className="p-3">{e.type}</td>
            <td className="p-3">{formatCurrency(e.cost)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
