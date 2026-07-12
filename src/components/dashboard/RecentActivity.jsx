export default function RecentActivity() {
  const activities = [
    "🚚 Truck TN01AB1234 assigned to Trip #101",
    "📦 Trip #98 completed successfully",
    "🛠 Vehicle TN22CD5678 moved to Maintenance",
    "⛽ Fuel log added for Truck TN09XY1111",
  ];

  return (
    <div className="p-5 bg-white shadow-md rounded-xl">
      <h2 className="mb-4 text-lg font-semibold">
        Recent Activity
      </h2>

      <ul className="space-y-3">
        {activities.map((activity, index) => (
          <li key={index} className="pb-2 border-b">
            {activity}
          </li>
        ))}
      </ul>
    </div>
  );
}