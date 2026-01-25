import { ReactNode } from "react";
import { DoctorSidebar } from "./DoctorSidebar";

export function DoctorDashboardLayout({ children, activeTab, onNavigate }) {
  return (
    <div className="min-h-screen bg-[#f8f9fa] flex">
      {/* Sidebar */}
      <DoctorSidebar activeTab={activeTab} onNavigate={onNavigate} />
      {/* Main Content */}
      <main className="flex-1 lg:ml-20 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
