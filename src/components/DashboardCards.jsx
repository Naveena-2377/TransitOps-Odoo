import { FaBus, FaUsers, FaRoute, FaTools } from "react-icons/fa";

export default function DashboardCards() {
  const cards = [
    {
      title: "Total Vehicles",
      value: 120,
      icon: <FaBus size={30} className="text-blue-600" />,
    },
    {
      title: "Active Drivers",
      value: 85,
      icon: <FaUsers size={30} className="text-green-600" />,
    },
    {
      title: "Today's Trips",
      value: 240,
      icon: <FaRoute size={30} className="text-orange-500" />,
    },
    {
      title: "Maintenance",
      value: 12,
      icon: <FaTools size={30} className="text-red-500" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <div
          key={index}
          className="flex items-center justify-between p-6 bg-white shadow rounded-xl"
        >
          <div>
            <h3 className="text-gray-500">{card.title}</h3>
            <p className="text-3xl font-bold">{card.value}</p>
          </div>

          {card.icon}
        </div>
      ))}
    </div>
  );
}