export default function QuickActions() {
  const actions = [
    "Add Vehicle",
    "Create Trip",
    "Maintenance",
    "Generate Report",
  ];

  return (
    <div className="p-5 bg-white shadow-md rounded-xl">
      <h2 className="mb-4 text-lg font-semibold">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {actions.map((action) => (
          <button
            key={action}
            className="py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  );
}