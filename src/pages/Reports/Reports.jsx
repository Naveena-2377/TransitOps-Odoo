import { useState, useEffect } from 'react';
import { getVehicleReportData, getFleetUtilization } from '../../services/reportService';
import { formatCurrency } from '../../utils/helpers';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';

export default function Reports() {
  const [data, setData] = useState([]);
  const [utilization, setUtilization] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getVehicleReportData(), getFleetUtilization()]).then(([reportData, util]) => {
      setData(reportData);
      setUtilization(util);
      setLoading(false);
    });
  }, []);

  const exportCSV = () => {
    const header = 'Vehicle,Fuel Efficiency (km/l),Operational Cost,ROI (%)\n';
    const rows = data.map((d) =>
      `${d.vehicle.registration_number},${d.fuelEfficiency},${d.operationalCost},${d.roi}`
    ).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transitops_report.csv';
    a.click();
  };

  if (loading) return <Loader text="Building report..." />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Reports & Analytics</h1>
          <p className="text-sm text-gray-500">Fleet Utilization: {utilization}%</p>
        </div>
        <Button onClick={exportCSV}>Export CSV</Button>
      </div>

      <table className="w-full text-sm bg-white rounded-xl shadow-sm border overflow-hidden">
        <thead className="bg-gray-50 text-gray-500 text-left">
          <tr>
            <th className="p-3">Vehicle</th>
            <th className="p-3">Fuel Efficiency (km/l)</th>
            <th className="p-3">Operational Cost</th>
            <th className="p-3">ROI (%)</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.vehicle.id} className="border-t">
              <td className="p-3">{d.vehicle.registration_number}</td>
              <td className="p-3">{d.fuelEfficiency}</td>
              <td className="p-3">{formatCurrency(d.operationalCost)}</td>
              <td className="p-3">{d.roi}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
