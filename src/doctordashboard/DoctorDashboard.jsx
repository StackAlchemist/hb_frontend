import { useState } from "react";
import { DoctorSidebar } from "./DoctorSidebar";
import { DoctorOverview } from "./DoctorOverview";
import { PendingRequestsPage } from "./PendingRequestsPage";
import { SchedulePage } from "./SchedulePage";
import { DoctorProfilePage } from "./DoctorProfilePage";

export function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const handleNavigate = (tab) => {
    if (tab === "home") {
      // Handle logout - redirect to home page
      window.location.href = "/";
      return;
    }
    setActiveTab(tab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "pending":
        return <PendingRequestsPage />;
      case "schedule":
        return <SchedulePage />;
      case "profile":
        return <DoctorProfilePage />;
      case "overview":
      default:
        return <DoctorOverview onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex">
      {/* Sidebar */}
      <DoctorSidebar activeTab={activeTab} onNavigate={handleNavigate} />

      {/* Main Content */}
      <main className="flex-1 lg:ml-20 p-4 sm:p-6 lg:p-8">
        {renderContent()}
      </main>
    </div>
  );
}
