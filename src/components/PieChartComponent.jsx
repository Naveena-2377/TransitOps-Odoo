import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const data = [
  { name: "Active", value: 70 },
  { name: "Maintenance", value: 20 },
  { name: "Inactive", value: 10 },
];

const COLORS = ["#22C55E", "#F59E0B", "#EF4444"];

export default function PieChartComponent() {
  return (
    <div className="p-6 mt-8 bg-white shadow rounded-xl">
      <h2 className="mb-4 text-xl font-bold">Vehicle Status</h2>

      <PieChart width={400} height={300}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}