/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { DoctorSidebar } from "./DoctorSidebar";
import { DoctorOverview } from "./DoctorOverview";
import { PendingRequestsPage } from "./PendingRequestsPage";
import { SchedulePage } from "./SchedulePage";
import { DoctorProfilePage } from "./DoctorProfilePage";
import { AppointmentHistoryPage } from "./AppointmentHistoryPage";
import { useAuth } from "../contexts/AuthContext";

export function DoctorDashboard() {
  const location = useLocation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  // Update active tab based on current path
  useEffect(() => {
    const path = location.pathname;
    if (path.includes("pending")) {
      setActiveTab("pending");
    } else if (path.includes("schedule")) {
      setActiveTab("schedule");
    } else if (path.includes("history")) {
      setActiveTab("history");
    } else if (path.includes("profile")) {
      setActiveTab("profile");
    } else {
      setActiveTab("overview");
    }
  }, [location]);

  const handleNavigate = (tab) => {
    if (tab === "home") {
      return;
    }
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Sidebar */}
      <DoctorSidebar activeTab={activeTab} onNavigate={handleNavigate} />

      {/* Main Content */}
      <main className="lg:ml-20 p-4 sm:p-6 lg:p-8 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <Routes>
            <Route index element={<DoctorOverview />} />
            <Route path="pending" element={<PendingRequestsPage />} />
            <Route path="schedule" element={<SchedulePage />} />
            <Route path="history" element={<AppointmentHistoryPage />} />
            <Route path="profile" element={<DoctorProfilePage />} />
            {/* Redirect any unknown paths to the main dashboard */}
            <Route
              path="*"
              element={<Navigate to="/doctor-dashboard" replace />}
            />
          </Routes>
        </div>
      </main>
    </div>
  );
}
