import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import { DataCacheProvider } from "./contexts/DataCacheContext";

import Home from "./pages/home/Home";
import AccessPage from "./pages/access/AccessPage";
import DashboardLayout from "./patientdashboard/DashboardLayout";
import DashboardOverview from "./patientdashboard/DashboardOverview";
import FindDoctorPage from "./patientdashboard/FindDoctorPage";
import AppointmentsPage from "./patientdashboard/AppointmentsPage";
import MedicalRecordsPage from "./patientdashboard/MedicalRecordsPage";
import ProfilePage from "./patientdashboard/ProfilePage";
import { DoctorDashboard } from "./doctordashboard/DoctorDashboard";

const App = () => {
  return (
    <>
      <AuthProvider>
        <DataCacheProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/access" element={<AccessPage />} />

            {/* Patient Dashboard Routes - Protected */}
            <Route
              path="/patient-dashboard"
              element={
                <ProtectedRoute allowedRoles={["patient"]}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardOverview />} />
              <Route path="find-doctor" element={<FindDoctorPage />} />
              <Route path="appointments" element={<AppointmentsPage />} />
              <Route path="records" element={<MedicalRecordsPage />} />
              <Route path="profile" element={<ProfilePage />} />
            </Route>

            {/* Doctor Dashboard Routes - Protected */}
            <Route
              path="/doctor-dashboard/*"
              element={
                <ProtectedRoute allowedRoles={["doctor"]}>
                  <DoctorDashboard />
                </ProtectedRoute>
              }
            />

            {/* Redirect old dashboard route to appropriate dashboard */}
            <Route
              path="/dashboard"
              element={<Navigate to="/patient-dashboard" replace />}
            />

            {/* Catch-all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </DataCacheProvider>
      </AuthProvider>

      {/* Toast Container - Bottom Left */}
      <ToastContainer
        position="bottom-left"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default App;
