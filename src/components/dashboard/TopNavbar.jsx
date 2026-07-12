import { Bell, UserCircle } from "lucide-react";

export default function TopNavbar() {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b shadow-sm">
      {/* Left Side */}
      <div>
        <h1 className="text-2xl font-bold text-blue-700">
          🚚 TransitOps Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Fleet Management System
        </p>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">
        <button className="relative">
          <Bell className="w-6 h-6 text-gray-600 hover:text-blue-600" />
          <span className="absolute px-1 text-xs text-white bg-red-500 rounded-full -top-1 -right-1">
            3
          </span>
        </button>

        <div className="flex items-center gap-2">
          <UserCircle className="text-blue-600 w-9 h-9" />
          <div>
            <p className="font-semibold">Admin</p>
            <p className="text-xs text-gray-500">Fleet Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
}