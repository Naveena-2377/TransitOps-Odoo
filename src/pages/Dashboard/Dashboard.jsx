import TopNavbar from "../../components/dashboard/TopNavbar";
import Sidebar from "../../components/dashboard/Sidebar";
import DashboardChart from "../../components/DashboardChart";
import Reports from "../../components/Reports";

export default function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 min-h-screen bg-gray-100">
        <TopNavbar />

        <div className="p-6">
          <h2 className="text-3xl font-bold">Dashboard</h2>

          <p className="mt-2 text-gray-500">
            Welcome to TransitOps Fleet Management System
          </p>

          <div className="p-6 mt-8 bg-white rounded-lg shadow">
            <DashboardChart />
          </div>
          <Reports />
        </div>
      </div>
    </div>
  );
}