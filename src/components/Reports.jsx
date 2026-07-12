export default function Reports() {

  const reports = [
    {
      date: "12-07-2026",
      vehicle: "TN01AB1234",
      driver: "Rahul",
      trips: 15,
      status: "Completed",
    },
    {
      date: "11-07-2026",
      vehicle: "TN02CD5678",
      driver: "Priya",
      trips: 18,
      status: "Completed",
    },
    {
      date: "10-07-2026",
      vehicle: "TN03EF9012",
      driver: "Arjun",
      trips: 12,
      status: "Pending",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Reports
      </h1>

      <div className="flex gap-4 mb-6">
        <button className="px-4 py-2 text-white bg-blue-600 rounded">
          Download PDF
        </button>

        <button className="px-4 py-2 text-white bg-green-600 rounded">
          Export CSV
        </button>
      </div>

      <table className="w-full border border-gray-300">

        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 border">Date</th>
            <th className="p-3 border">Vehicle</th>
            <th className="p-3 border">Driver</th>
            <th className="p-3 border">Trips</th>
            <th className="p-3 border">Status</th>
          </tr>
        </thead>

        <tbody>
          {reports.map((report, index) => (
            <tr key={index}>
              <td className="p-3 border">{report.date}</td>
              <td className="p-3 border">{report.vehicle}</td>
              <td className="p-3 border">{report.driver}</td>
              <td className="p-3 border">{report.trips}</td>
              <td className="p-3 border">{report.status}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}