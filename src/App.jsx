import { Routes, Route } from "react-router-dom";
import "./index.css";
import Home from "./pages/home/Home";
import AccessPage from "./pages/access/AccessPage";
import DashboardLayout from "./patientdashboard/DashboardLayout";
import DashboardOverviewNew from "./patientdashboard/DashboardOverviewNew";
import FindDoctorPage from "./patientdashboard/FindDoctorPage";
import AppointmentsPage from "./patientdashboard/AppointmentsPage";
import MedicalRecordsPage from "./patientdashboard/MedicalRecordsPage";
import ProfilePage from "./patientdashboard/ProfilePage";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/access" element={<AccessPage />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardOverviewNew />} />
          <Route path="find-doctor" element={<FindDoctorPage />} />
          <Route path="appointments" element={<AppointmentsPage />} />
          <Route path="records" element={<MedicalRecordsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        {/* Add a catch-all route for 404 */}
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
};

export default App;
