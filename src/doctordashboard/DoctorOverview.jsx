/* eslint-disable react-hooks/exhaustive-deps */
import {
  Calendar,
  Clock,
  Users,
  CheckCircle,
  AlertCircle,
  User,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import doctorService from "../services/api/doctorService";

// ImageWithFallback component
const ImageWithFallback = ({ src, alt, className }) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center`}
      >
        <span className="text-blue-600 font-semibold text-lg">
          {alt?.charAt(0) || "D"}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
};

// StarIcon component
const StarIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>
);

export function DoctorOverview() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [doctorProfile, setDoctorProfile] = useState(null);
  const [stats, setStats] = useState({
    pendingRequests: 0,
    acceptedToday: 0,
    totalPatients: 0,
    experience: 12,
  });
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);

  // Navigation handlers
  const goToPending = () => navigate("/doctor-dashboard/pending");
  const goToSchedule = () => navigate("/doctor-dashboard/schedule");
  const goToProfile = () => navigate("/doctor-dashboard/profile");

  // Load doctor profile from localStorage on mount
  useEffect(() => {
    const loadStoredDoctorData = () => {
      const storedData = localStorage.getItem("doctorData");
      if (storedData) {
        try {
          const parsed = JSON.parse(storedData);
          setDoctorProfile(parsed);
        } catch (e) {
          console.error("Error parsing stored doctor data:", e);
        }
      }
    };

    loadStoredDoctorData();
  }, []);

  useEffect(() => {
    if (user?.id) {
      fetchDashboardData();
      fetchDoctorProfile();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const response = await doctorService.getAppointments(user.id);
      const appointments = response?.appointments || [];

      const doctorData =
        doctorProfile || JSON.parse(localStorage.getItem("doctorData") || "{}");

      const pending = appointments.filter(
        (apt) =>
          apt?.status === "pending" || apt?.appointmentStatus === "pending",
      );

      const accepted = appointments.filter(
        (apt) =>
          apt?.status === "approved" ||
          apt?.status === "accepted" ||
          apt?.status === "confirmed" ||
          apt?.appointmentStatus === "approved" ||
          apt?.appointmentStatus === "accepted" ||
          apt?.appointmentStatus === "confirmed",
      );

      // Calculate today's accepted appointments
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const acceptedToday = accepted.filter((apt) => {
        const aptDate = new Date(apt.appointmentDate || apt.date);
        aptDate.setHours(0, 0, 0, 0);
        return aptDate.getTime() === today.getTime();
      });

      // Get upcoming appointments
      const upcoming = accepted
        .filter((apt) => {
          const aptDate = new Date(apt.appointmentDate || apt.date);
          return aptDate >= new Date();
        })
        .sort((a, b) => {
          const dateA = new Date(a.appointmentDate || a.date);
          const dateB = new Date(b.appointmentDate || b.date);
          return dateA - dateB;
        });

      setPendingRequests(pending.slice(0, 2));
      setUpcomingAppointments(upcoming.slice(0, 2));

      setStats({
        pendingRequests: pending.length,
        acceptedToday: acceptedToday.length,
        totalPatients: appointments.length,
        experience: doctorData?.experience || 12,
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      const doctorData =
        doctorProfile || JSON.parse(localStorage.getItem("doctorData") || "{}");
      setStats({
        pendingRequests: 0,
        acceptedToday: 0,
        totalPatients: 0,
        experience: doctorData?.experience || 12,
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchDoctorProfile = async () => {
    try {
      const response = await doctorService.getDoctorProfile(user.id);
      if (response && response.doctor) {
        setDoctorProfile(response.doctor);
        localStorage.setItem("doctorData", JSON.stringify(response.doctor));
        setStats((prev) => ({
          ...prev,
          experience: response.doctor.experience || prev.experience,
        }));
      }
    } catch (error) {
      console.error("Error fetching doctor profile:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const displayDoctor =
    doctorProfile || JSON.parse(localStorage.getItem("doctorData") || "{}");

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-['Poppins:SemiBold',sans-serif] text-[20px] sm:text-[24px] lg:text-[28px] text-[#171717] mb-1">
            Welcome, {displayDoctor?.name || user?.name || "Doctor"}!
          </h1>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] sm:text-[14px] text-gray-500">
            Here's your schedule overview for today
          </p>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <Calendar className="w-4 h-4" />
          <span className="font-['Poppins:Regular',sans-serif] text-[13px] sm:text-[14px]">
            {new Date().toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <AlertCircle className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] mb-1">
            {stats.pendingRequests}
          </p>
          <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-white/80">
            Pending Requests
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <CheckCircle className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] mb-1">
            {stats.acceptedToday}
          </p>
          <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-white/80">
            Accepted Today
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <Users className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] mb-1">
            {stats.totalPatients}
          </p>
          <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-white/80">
            Total Patients
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <Clock className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] mb-1">
            {stats.experience}
          </p>
          <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-white/80">
            Years Experience
          </p>
        </div>
      </div>

      {/* Main Action Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
        {/* Pending Requests Card */}
        <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-yellow-200 hover:border-yellow-400 hover:shadow-lg transition-all group">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-yellow-100 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 lg:w-7 lg:h-7 text-yellow-600" />
              </div>
              <div>
                <h3 className="font-['Poppins:SemiBold',sans-serif] text-[16px] lg:text-[18px] text-[#171717] mb-1">
                  Pending Requests
                </h3>
                <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                  Requires your attention
                </p>
              </div>
            </div>
            <button
              onClick={goToPending}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-yellow-600 flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          <div className="space-y-2.5">
            {pendingRequests.length > 0 ? (
              pendingRequests.map((request) => (
                <div
                  key={request._id || request.id}
                  className="bg-yellow-50 rounded-lg p-3 border border-yellow-100"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                        alt={
                          request.patientName ||
                          request.patient?.name ||
                          "Patient"
                        }
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717] truncate">
                        {request.patientName ||
                          request.patient?.name ||
                          "Patient"}
                      </p>
                      <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500">
                        {request.complaint ||
                          request.reason ||
                          "General checkup"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-3.5 h-3.5 text-yellow-600" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px]">
                      {new Date(
                        request.appointmentDate || request.date,
                      ).toLocaleDateString()}{" "}
                      • {request.appointmentTime || request.time}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6">
                <p className="text-sm text-gray-400">No pending requests</p>
              </div>
            )}
          </div>

          <button
            onClick={goToPending}
            className="w-full mt-4 py-2.5 rounded-lg border border-yellow-600 text-yellow-700 font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-yellow-600 hover:text-white transition-colors"
          >
            Review All Requests
          </button>
        </div>

        {/* Today's Schedule Card */}
        <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-green-200 hover:border-green-400 hover:shadow-lg transition-all group">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-green-100 flex items-center justify-center">
                <Calendar className="w-6 h-6 lg:w-7 lg:h-7 text-green-600" />
              </div>
              <div>
                <h3 className="font-['Poppins:SemiBold',sans-serif] text-[16px] lg:text-[18px] text-[#171717] mb-1">
                  Today's Schedule
                </h3>
                <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                  Upcoming appointments
                </p>
              </div>
            </div>
            <button
              onClick={goToSchedule}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-green-600 flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          <div className="space-y-2.5">
            {upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((apt) => (
                <div
                  key={apt._id || apt.id}
                  className="bg-green-50 rounded-lg p-3 border border-green-100"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                        alt={apt.patientName || apt.patient?.name || "Patient"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717] truncate">
                        {apt.patientName || apt.patient?.name || "Patient"}
                      </p>
                      <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500">
                        {apt.complaint || apt.reason || "General checkup"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-3.5 h-3.5 text-green-600" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px]">
                      {new Date(
                        apt.appointmentDate || apt.date,
                      ).toLocaleDateString()}{" "}
                      • {apt.appointmentTime || apt.time}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6">
                <p className="text-sm text-gray-400">
                  No appointments scheduled
                </p>
              </div>
            )}
          </div>

          <button
            onClick={goToSchedule}
            className="w-full mt-4 py-2.5 rounded-lg border border-green-600 text-green-700 font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-green-600 hover:text-white transition-colors"
          >
            View Full Schedule
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100 hover:border-[#0362f2] hover:shadow-lg transition-all group lg:col-span-2">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-blue-100 flex items-center justify-center">
                <User className="w-6 h-6 lg:w-7 lg:h-7 text-[#0362f2]" />
              </div>
              <div>
                <h3 className="font-['Poppins:SemiBold',sans-serif] text-[16px] lg:text-[18px] text-[#171717] mb-1">
                  My Profile
                </h3>
                <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                  Manage your professional information
                </p>
              </div>
            </div>
            <button
              onClick={goToProfile}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-[#0362f2] flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
              <ImageWithFallback
                src={
                  displayDoctor?.profileImage ||
                  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop"
                }
                alt={displayDoctor?.name || "Doctor"}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div>
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] lg:text-[18px] text-[#171717] mb-1">
                    {displayDoctor?.name || "Doctor"}
                  </p>
                  <p className="font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] text-[#0362f2] mb-2">
                    {displayDoctor?.specialization || "Specialist"}
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                    {displayDoctor?.email || user?.email}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#0362f2]">
                    ₦{displayDoctor?.fee?.toLocaleString() || "20,000"}
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500">
                    per consultation
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500 mb-1">
                    Experience
                  </p>
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717]">
                    {displayDoctor?.experience || stats.experience} years
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500 mb-1">
                    Total Patients
                  </p>
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717]">
                    {stats.totalPatients}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 col-span-2 sm:col-span-1">
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500 mb-1">
                    Rating
                  </p>
                  <div className="flex items-center gap-1">
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717]">
                      {displayDoctor?.rating || "4.8"}
                    </p>
                    <StarIcon className="w-4 h-4 text-yellow-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={goToProfile}
            className="w-full mt-4 py-2.5 rounded-lg border border-[#0362f2] text-[#0362f2] font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-[#0362f2] hover:text-white transition-colors"
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Quick Actions Banner */}
      <div className="bg-gradient-to-r from-[#0362f2] to-[#0352d2] rounded-xl lg:rounded-2xl p-5 lg:p-6 text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] mb-2">
              Ready to help your patients?
            </h3>
            <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-white/80">
              Review pending requests and manage your appointments efficiently
            </p>
          </div>
          <button
            onClick={goToPending}
            className="px-6 py-3 bg-white text-[#0362f2] rounded-xl font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] hover:bg-gray-100 transition-colors whitespace-nowrap"
          >
            View Requests
          </button>
        </div>
      </div>
    </div>
  );
}
