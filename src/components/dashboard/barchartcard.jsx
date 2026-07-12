import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { status: "Completed", trips: 45 },
  { status: "Pending", trips: 12 },
  { status: "Cancelled", trips: 5 },
];

export default function BarChartCard() {
  return (
    <div className="p-5 bg-white shadow-md rounded-xl">
      <h2 className="mb-4 text-lg font-semibold">Trip Status</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="status" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="trips" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}