/* eslint-disable no-unused-vars */
import { Outlet } from "react-router-dom";
import DashboardSidebar from "./DashboardSidebar";
import { useLocation, useNavigate } from "react-router-dom";

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  // Determine active tab from URL path
  const getActiveTab = () => {
    const path = location.pathname;
    if (path.includes("find-doctor")) return "find-doctor";
    if (path.includes("appointments")) return "appointment";
    if (path.includes("records")) return "records";
    if (path.includes("profile")) return "profile";
    return "dashboard";
  };

  const handleNavigate = (tab) => {
    const routeMap = {
      dashboard: "/patient-dashboard",
      "find-doctor": "/patient-dashboard/find-doctor",
      appointment: "/patient-dashboard/appointments",
      records: "/patient-dashboard/records",
      profile: "/patient-dashboard/profile",
    };

    if (routeMap[tab]) {
      navigate(routeMap[tab]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <DashboardSidebar
        activeTab={getActiveTab()}
        onNavigate={handleNavigate}
      />

      {/* Main Content - Using Outlet for nested routes */}
      <main className="flex-1 lg:ml-20 p-4 sm:p-6 lg:p-8">
        <Outlet context={{ onNavigate: handleNavigate }} />{" "}
        {/* This renders the nested child routes */}
      </main>
    </div>
  );
}
