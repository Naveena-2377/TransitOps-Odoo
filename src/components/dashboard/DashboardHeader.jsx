import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", trips: 20 },
  { name: "Tue", trips: 35 },
  { name: "Wed", trips: 25 },
  { name: "Thu", trips: 40 },
  { name: "Fri", trips: 30 },
];

function DashboardChart() {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <h3>Weekly Trips</h3>

      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="trips" fill="#4F46E5" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DashboardChart;