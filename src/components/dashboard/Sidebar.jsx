import {
  LayoutDashboard,
  Truck,
  Users,
  Route,
  Wrench,
  FileText,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Vehicles", icon: <Truck size={20} /> },
    { name: "Drivers", icon: <Users size={20} /> },
    { name: "Trips", icon: <Route size={20} /> },
    { name: "Maintenance", icon: <Wrench size={20} /> },
    { name: "Reports", icon: <FileText size={20} /> },
  ];

  return (
    <div className="flex flex-col w-64 h-screen text-white bg-blue-900">
      {/* Logo */}
      <div className="p-6 border-b border-blue-700">
        <h1 className="text-2xl font-bold">🚚 TransitOps</h1>
        <p className="text-sm text-blue-200">
          Fleet Management
        </p>
      </div>

      {/* Menu */}
      <nav className="flex-1 mt-4">
        {menuItems.map((item) => (
          <button
            key={item.name}
            className="flex items-center w-full gap-3 px-6 py-3 text-left transition hover:bg-blue-800"
          >
            {item.icon}
            <span>{item.name}</span>
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-700">
        <button className="flex items-center gap-3 hover:text-red-300">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
}