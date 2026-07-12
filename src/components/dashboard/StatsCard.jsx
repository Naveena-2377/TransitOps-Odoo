export default function StatsCard({ title, value, icon, color = "text-blue-600" }) {
  return (
    <div className="p-5 transition duration-300 bg-white border border-gray-200 shadow-md rounded-xl hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-500">
            {title}
          </h3>

          <h2 className={`text-3xl font-bold mt-2 ${color}`}>
            {value}
          </h2>
        </div>

        <div className="text-4xl">
          {icon}
        </div>
      </div>
    </div>
  );
}