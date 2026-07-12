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
  { day: "Mon", trips: 20 },
  { day: "Tue", trips: 35 },
  { day: "Wed", trips: 28 },
  { day: "Thu", trips: 40 },
  { day: "Fri", trips: 30 },
];

export default function DashboardChart() {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <h3>Weekly Trips</h3>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="trips" fill="#3B82F6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}