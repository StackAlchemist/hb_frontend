/* eslint-disable react-hooks/exhaustive-deps */
import {
  Calendar,
  Clock,
  Users,
  CheckCircle,
  AlertCircle,
  User,
  ArrowRight,
  History,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import doctorService from "../services/api/doctorService";

// ─── Small Helpers ────────────────────────────────────────────────────────────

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

const StarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>
);

/**
 * Format "HH:MM" -> "9:30 AM"
 */
const formatTime = (timeString) => {
  if (!timeString) return "Time TBD";
  const match = timeString.match(/^(\d{1,2}):(\d{2})$/);
  if (match) {
    const h = parseInt(match[1], 10);
    const m = match[2];
    const ampm = h >= 12 ? "PM" : "AM";
    const displayH = h % 12 || 12;
    return `${displayH}:${m} ${ampm}`;
  }
  return timeString;
};

/**
 * True when the appointment date is today or in the future,
 * AND (if today) the time hasn't passed yet.
 */
const isUpcoming = (apt) => {
  const now = new Date();
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);

  const aptDate = new Date(apt.appointmentDate);
  const aptDateStart = new Date(aptDate);
  aptDateStart.setHours(0, 0, 0, 0);

  if (aptDateStart > todayStart) return true;

  if (aptDateStart.getTime() === todayStart.getTime()) {
    const [h, m] = (apt.appointmentTime || "00:00").split(":").map(Number);
    const aptDateTime = new Date(aptDate);
    aptDateTime.setHours(h, m, 0, 0);
    return aptDateTime >= now;
  }

  return false;
};

/**
 * True when the appointment is today AND the time hasn't passed yet.
 */
const isTodayAndUpcoming = (apt) => {
  const now = new Date();
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);

  const aptDate = new Date(apt.appointmentDate);
  const aptDateStart = new Date(aptDate);
  aptDateStart.setHours(0, 0, 0, 0);

  if (aptDateStart.getTime() !== todayStart.getTime()) return false;

  const [h, m] = (apt.appointmentTime || "00:00").split(":").map(Number);
  const aptDateTime = new Date(aptDate);
  aptDateTime.setHours(h, m, 0, 0);
  return aptDateTime >= now;
};

// ─── Component ────────────────────────────────────────────────────────────────

export function DoctorOverview() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [doctorProfile, setDoctorProfile] = useState(null);
  const [stats, setStats] = useState({
    pendingCount: 0,
    todayCount: 0,
    totalAppointments: 0,
    experience: 0,
  });
  const [todaysAppointments, setTodaysAppointments] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);

  const goToPending = () => navigate("/doctor-dashboard/pending");
  const goToSchedule = () => navigate("/doctor-dashboard/schedule");
  const goToProfile = () => navigate("/doctor-dashboard/profile");
  const goToHistory = () => navigate("/doctor-dashboard/history");

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Resolve doctor ID — prefer auth context, fall back to localStorage
      const stored = JSON.parse(localStorage.getItem("doctorData") || "{}");
      const doctorId = user?.id || stored?._id || stored?.id;

      if (!doctorId) {
        console.warn("No doctorId available — showing cached data only");
        setDoctorProfile(stored);
        setLoading(false);
        return;
      }

      // Single API call: GET /api/doctors/details?doctorId=...
      // Returns { doctor: { ...profileFields, appointments: [...] } }
      const response = await doctorService.getDoctorProfile(doctorId);
      const doctor = response?.doctor || stored;

      // Persist fresh data
      if (response?.doctor) {
        localStorage.setItem("doctorData", JSON.stringify(response.doctor));
      }

      setDoctorProfile(doctor);

      // ── Process appointments ───────────────────────────────────────────
      const appointments = Array.isArray(doctor?.appointments)
        ? doctor.appointments
        : [];

      // Pending = appointmentStatus "pending" AND date/time not yet passed
      const pending = appointments.filter(
        (apt) => apt.appointmentStatus === "pending" && isUpcoming(apt),
      );

      // Today's remaining = any non-cancelled/rejected status, today, time not passed
      const todayUpcoming = appointments.filter(
        (apt) =>
          isTodayAndUpcoming(apt) &&
          apt.appointmentStatus !== "cancelled" &&
          apt.appointmentStatus !== "rejected",
      );

      // Sort today by time ascending
      todayUpcoming.sort((a, b) =>
        (a.appointmentTime || "").localeCompare(b.appointmentTime || ""),
      );

      setPendingRequests(pending.slice(0, 2));
      setTodaysAppointments(todayUpcoming.slice(0, 2));
      setStats({
        pendingCount: pending.length,
        todayCount: todayUpcoming.length,
        totalAppointments: appointments.length,
        experience: doctor?.experience ?? 0,
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      const stored = JSON.parse(localStorage.getItem("doctorData") || "{}");
      setDoctorProfile(stored);
      setStats({
        pendingCount: 0,
        todayCount: 0,
        totalAppointments: stored?.appointments?.length ?? 0,
        experience: stored?.experience ?? 0,
      });
    } finally {
      setLoading(false);
    }
  };

  // ── Loading ──────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // ── Derived display values ───────────────────────────────────────────────────
  const display = doctorProfile || {};
  const doctorName = display?.name || user?.name || "Doctor";

  const todayFormatted = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* ── Welcome Header ────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-['Poppins:SemiBold',sans-serif] text-[20px] sm:text-[24px] lg:text-[28px] text-[#171717] mb-1">
            Welcome, {doctorName}!
          </h1>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] sm:text-[14px] text-gray-500">
            Here's your schedule overview for today
          </p>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <Calendar className="w-4 h-4" />
          <span className="font-['Poppins:Regular',sans-serif] text-[13px] sm:text-[14px]">
            {todayFormatted}
          </span>
        </div>
      </div>

      {/* ── Quick Stats ───────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <AlertCircle className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] mb-1">
            {stats.pendingCount}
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
            {stats.todayCount}
          </p>
          <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-white/80">
            Today's Remaining
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <Users className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] mb-1">
            {stats.totalAppointments}
          </p>
          <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-white/80">
            Total Appointments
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

      {/* ── Main Cards ────────────────────────────────────────────────────── */}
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

          <div className="space-y-2.5">
            {pendingRequests.length > 0 ? (
              pendingRequests.map((req) => (
                <div
                  key={req._id}
                  className="bg-yellow-50 rounded-lg p-3 border border-yellow-100"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(req.patientName || "Patient")}&background=f59e0b&color=fff&size=40`}
                        alt={req.patientName || "Patient"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717] truncate">
                        {req.patientName || "Patient"}
                      </p>
                      <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500 truncate">
                        {req.patientComplaint || "General checkup"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <Clock className="w-3.5 h-3.5 text-yellow-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px]">
                      {new Date(req.appointmentDate).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}{" "}
                      · {formatTime(req.appointmentTime)}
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
                  {stats.todayCount} remaining appointment
                  {stats.todayCount !== 1 ? "s" : ""} today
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

          <div className="space-y-2.5">
            {todaysAppointments.length > 0 ? (
              todaysAppointments.map((apt) => (
                <div
                  key={apt._id}
                  className="bg-green-50 rounded-lg p-3 border border-green-100"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(apt.patientName || "Patient")}&background=10b981&color=fff&size=40`}
                        alt={apt.patientName || "Patient"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717] truncate">
                        {apt.patientName || "Patient"}
                      </p>
                      <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500 truncate">
                        {apt.patientComplaint || "General checkup"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-600">
                      {formatTime(apt.appointmentTime)}
                    </span>
                    {apt.appointmentStatus && (
                      <span className="ml-auto px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-['Poppins:Medium',sans-serif] capitalize">
                        {apt.appointmentStatus}
                      </span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-sm text-gray-600 font-medium mb-1">
                  No remaining appointments today
                </p>
                <p className="text-xs text-gray-400">
                  Check upcoming schedule or review pending requests.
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

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
              <ImageWithFallback
                src={
                  display?.img ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(doctorName)}&background=0362f2&color=fff&size=96`
                }
                alt={doctorName}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 w-full">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div>
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] lg:text-[18px] text-[#171717] mb-1">
                    {doctorName}
                  </p>
                  <p className="font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] text-[#0362f2] mb-1">
                    {display?.specialization || "Specialist"}
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                    {display?.email || user?.email || ""}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#0362f2]">
                    &#8358;
                    {display?.fee != null
                      ? Number(display.fee).toLocaleString()
                      : "—"}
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
                    {display?.experience ?? 0} yrs
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500 mb-1">
                    Appointments
                  </p>
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717]">
                    {stats.totalAppointments}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 col-span-2 sm:col-span-1">
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500 mb-1">
                    Location
                  </p>
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717] truncate">
                    {display?.location || "—"}
                  </p>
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

      {/* ── Pending Banner ────────────────────────────────────────────────── */}
      {stats.pendingCount > 0 && (
        <div className="bg-gradient-to-r from-[#0362f2] to-[#0352d2] rounded-xl lg:rounded-2xl p-5 lg:p-6 text-white">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] mb-2">
                You have {stats.pendingCount} pending request
                {stats.pendingCount !== 1 ? "s" : ""}
              </h3>
              <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-white/80">
                Review and respond to patient appointment requests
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
      )}

      {/* ── History Quick Link ────────────────────────────────────────────── */}
      <div
        onClick={goToHistory}
        className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-gray-100 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer flex items-center justify-between group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
            <History className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] text-[#171717]">
              Appointment History
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
              View past consultations and completed appointments
            </p>
          </div>
        </div>
        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
      </div>
    </div>
  );
}
