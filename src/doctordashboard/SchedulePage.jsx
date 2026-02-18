/* eslint-disable react-hooks/exhaustive-deps */
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  User,
  CheckCircle,
  Loader,
  Filter,
  ChevronDown,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import doctorService from "../services/api/doctorService";

const ImageWithFallback = ({ src, alt, className }) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center`}
      >
        <span className="text-blue-600 font-semibold text-lg">
          {alt?.charAt(0) || "P"}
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

const CloseIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/**
 * Check if an appointment is upcoming:
 * - future date, OR
 * - today AND appointmentTime >= now
 */
const isUpcomingAppointment = (apt) => {
  const now = new Date();
  const aptDate = new Date(apt.appointmentDate);

  const todayMidnight = new Date(now);
  todayMidnight.setHours(0, 0, 0, 0);

  const aptDateMidnight = new Date(aptDate);
  aptDateMidnight.setHours(0, 0, 0, 0);

  if (aptDateMidnight > todayMidnight) return true;

  if (aptDateMidnight.getTime() === todayMidnight.getTime()) {
    const [hours, minutes] = (apt.appointmentTime || "00:00")
      .split(":")
      .map(Number);
    const aptDateTime = new Date(aptDate);
    aptDateTime.setHours(hours, minutes, 0, 0);
    return aptDateTime >= now;
  }

  return false;
};

const isTodayAppointment = (apt) => {
  const now = new Date();
  const aptDate = new Date(apt.appointmentDate);

  const todayMidnight = new Date(now);
  todayMidnight.setHours(0, 0, 0, 0);

  const aptDateMidnight = new Date(aptDate);
  aptDateMidnight.setHours(0, 0, 0, 0);

  return aptDateMidnight.getTime() === todayMidnight.getTime();
};

const formatTime = (timeString) => {
  if (!timeString) return "Time TBD";
  if (timeString.match(/^\d{2}:\d{2}$/)) {
    const [h, m] = timeString.split(":").map(Number);
    const ampm = h >= 12 ? "PM" : "AM";
    const displayH = h % 12 || 12;
    return `${displayH}:${m.toString().padStart(2, "0")} ${ampm}`;
  }
  try {
    const date = new Date(timeString);
    if (!isNaN(date.getTime())) {
      return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    }
  } catch {
    // ignore
  }
  return timeString;
};

const formatDate = (dateString) => {
  if (!dateString) return "Date not set";
  try {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateString;
  }
};

const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case "approved":
    case "confirmed":
      return "bg-green-100 text-green-700";
    case "pending":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-blue-100 text-blue-700";
  }
};

const getStatusLabel = (status) => {
  switch (status?.toLowerCase()) {
    case "approved":
      return "Approved";
    case "confirmed":
      return "Confirmed";
    case "pending":
      return "Pending";
    default:
      return status || "Scheduled";
  }
};

// Filter options
const FILTER_OPTIONS = [
  { value: "all", label: "All Upcoming" },
  { value: "today", label: "Today Only" },
  { value: "week", label: "This Week" },
  { value: "approved", label: "Approved" },
  { value: "pending", label: "Pending" },
];

export function SchedulePage() {
  const { user } = useAuth();
  const [allAppointments, setAllAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  useEffect(() => {
    loadAppointments();
  }, [user]);

  const loadAppointments = async () => {
    setLoading(true);
    try {
      const storedDoctorData = localStorage.getItem("doctorData");
      let id = user?.id;

      if (!id && storedDoctorData) {
        const parsed = JSON.parse(storedDoctorData);
        id = parsed._id || parsed.id;
      }

      if (id) {
        const response = await doctorService.getAppointments(id);
        const appointments = response?.appointments || [];

        // Only keep upcoming appointments (today time not passed + future), exclude cancelled/rejected
        const upcoming = appointments.filter(
          (apt) =>
            isUpcomingAppointment(apt) &&
            apt.appointmentStatus !== "cancelled" &&
            apt.appointmentStatus !== "rejected",
        );

        // Sort by date then time
        upcoming.sort((a, b) => {
          const dateA = new Date(a.appointmentDate);
          const dateB = new Date(b.appointmentDate);
          if (dateA.getTime() !== dateB.getTime()) return dateA - dateB;
          return (a.appointmentTime || "").localeCompare(
            b.appointmentTime || "",
          );
        });

        setAllAppointments(upcoming);
      }
    } catch (error) {
      console.error("Error loading appointments:", error);
    } finally {
      setLoading(false);
    }
  };

  // Apply active filter
  const getFilteredAppointments = () => {
    const now = new Date();
    const endOfWeek = new Date(now);
    endOfWeek.setDate(now.getDate() + (7 - now.getDay()));
    endOfWeek.setHours(23, 59, 59, 999);

    switch (activeFilter) {
      case "today":
        return allAppointments.filter((apt) => isTodayAppointment(apt));

      case "week":
        return allAppointments.filter((apt) => {
          const aptDate = new Date(apt.appointmentDate);
          return aptDate <= endOfWeek;
        });

      case "approved":
        return allAppointments.filter(
          (apt) =>
            apt.appointmentStatus === "approved" ||
            apt.appointmentStatus === "confirmed",
        );

      case "pending":
        return allAppointments.filter(
          (apt) => apt.appointmentStatus === "pending",
        );

      default:
        return allAppointments;
    }
  };

  const filtered = getFilteredAppointments();

  // Group by date
  const groupedByDate = filtered.reduce((acc, apt) => {
    const dateKey = formatDate(apt.appointmentDate);
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(apt);
    return acc;
  }, {});

  const sortedDateKeys = Object.keys(groupedByDate).sort(
    (a, b) => new Date(a) - new Date(b),
  );

  const activeFilterLabel =
    FILTER_OPTIONS.find((f) => f.value === activeFilter)?.label ||
    "All Upcoming";

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader className="w-8 h-8 text-[#0362f2] animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-['Poppins:SemiBold',sans-serif] text-[20px] sm:text-[24px] lg:text-[28px] text-[#171717] mb-1">
            My Schedule
          </h1>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] sm:text-[14px] text-gray-500">
            Upcoming appointments — today and future
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full">
          <CheckCircle className="w-4 h-4 text-green-600" />
          <span className="font-['Poppins:SemiBold',sans-serif] text-[13px] sm:text-[14px] text-green-700">
            {filtered.length} Upcoming
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Desktop: show all filter tabs */}
        <div className="hidden sm:flex items-center gap-2 flex-wrap">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setActiveFilter(opt.value)}
              className={`px-4 py-2 rounded-full font-['Poppins:Medium',sans-serif] text-[13px] transition-colors border ${
                activeFilter === opt.value
                  ? "bg-[#0362f2] text-white border-[#0362f2]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#0362f2] hover:text-[#0362f2]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Mobile: dropdown */}
        <div className="sm:hidden relative">
          <button
            onClick={() => setShowFilterMenu(!showFilterMenu)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl font-['Poppins:Medium',sans-serif] text-[13px] text-gray-700"
          >
            <Filter className="w-4 h-4" />
            {activeFilterLabel}
            <ChevronDown className="w-4 h-4" />
          </button>
          {showFilterMenu && (
            <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10 min-w-[180px]">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setActiveFilter(opt.value);
                    setShowFilterMenu(false);
                  }}
                  className={`w-full text-left px-4 py-3 font-['Poppins:Medium',sans-serif] text-[13px] transition-colors first:rounded-t-xl last:rounded-b-xl ${
                    activeFilter === opt.value
                      ? "bg-[#0362f2] text-white"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Appointments */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl lg:rounded-2xl p-8 lg:p-12 border border-gray-100 text-center">
          <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 lg:w-10 lg:h-10 text-gray-400" />
          </div>
          <h3 className="font-['Poppins:SemiBold',sans-serif] text-[16px] lg:text-[18px] text-[#171717] mb-2">
            No Appointments Found
          </h3>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-500">
            {activeFilter === "all"
              ? "You don't have any upcoming appointments."
              : `No appointments match the "${activeFilterLabel}" filter.`}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {sortedDateKeys.map((dateKey) => {
            const isToday = dateKey === formatDate(new Date().toISOString());
            return (
              <div key={dateKey} className="space-y-3">
                {/* Date Header */}
                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-gray-200"></div>
                  <div
                    className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                      isToday
                        ? "bg-[#0362f2] text-white"
                        : "bg-gray-50 text-gray-700"
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px]">
                      {isToday ? "Today" : dateKey}
                    </span>
                    <span
                      className={`font-['Poppins:Regular',sans-serif] text-[12px] ${
                        isToday ? "text-white/80" : "text-gray-500"
                      }`}
                    >
                      ({groupedByDate[dateKey].length}{" "}
                      {groupedByDate[dateKey].length === 1
                        ? "appointment"
                        : "appointments"}
                      )
                    </span>
                  </div>
                  <div className="h-px flex-1 bg-gray-200"></div>
                </div>

                {/* Appointment Cards */}
                <div className="grid grid-cols-1 gap-4">
                  {groupedByDate[dateKey].map((apt) => (
                    <div
                      key={apt._id || apt.id}
                      className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border-2 border-green-200 hover:border-green-400 hover:shadow-lg transition-all"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                        {/* Patient Info */}
                        <div className="flex items-start gap-3 lg:gap-4 flex-1">
                          <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                            <ImageWithFallback
                              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                                apt.patientName || "Patient",
                              )}&background=10b981&color=fff&size=64`}
                              alt={apt.patientName || "Patient"}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div>
                                <h3 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717] mb-1">
                                  {apt.patientName || "Patient"}
                                </h3>
                              </div>
                              <span
                                className={`px-3 py-1 rounded-full font-['Poppins:Medium',sans-serif] text-[11px] lg:text-[12px] whitespace-nowrap ${getStatusColor(
                                  apt.appointmentStatus,
                                )}`}
                              >
                                {getStatusLabel(apt.appointmentStatus)}
                              </span>
                            </div>

                            <div className="space-y-1.5">
                              {(apt.patientComplaint || apt.reason) && (
                                <div className="flex items-center gap-2 text-gray-600">
                                  <User className="w-4 h-4 text-green-600 flex-shrink-0" />
                                  <span className="font-['Poppins:Medium',sans-serif] text-[12px] lg:text-[13px]">
                                    {apt.patientComplaint || apt.reason}
                                  </span>
                                </div>
                              )}
                              <div className="flex items-center gap-2 text-gray-600">
                                <Clock className="w-4 h-4 text-green-600 flex-shrink-0" />
                                <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px]">
                                  {formatTime(apt.appointmentTime)}
                                </span>
                              </div>
                              {apt.location && (
                                <div className="flex items-center gap-2 text-gray-600">
                                  <MapPin className="w-4 h-4 text-green-600 flex-shrink-0" />
                                  <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px]">
                                    {apt.location}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Action Button */}
                        <div>
                          <button
                            onClick={() => setSelectedAppointment(apt)}
                            className="w-full lg:w-[160px] px-4 py-2.5 rounded-lg border-2 border-green-600 text-green-700 font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-green-50 transition-colors"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Patient Details Modal */}
      {selectedAppointment && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedAppointment(null)}
        >
          <div
            className="bg-white rounded-2xl p-6 lg:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] text-[#171717] mb-1">
                  Appointment Details
                </h2>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-500">
                  {formatDate(selectedAppointment.appointmentDate)} at{" "}
                  {formatTime(selectedAppointment.appointmentTime)}
                </p>
              </div>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <CloseIcon className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Patient Info */}
            <div className="flex items-start gap-4 mb-6 pb-6 border-b border-gray-100">
              <div className="w-20 h-20 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                <ImageWithFallback
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    selectedAppointment.patientName || "Patient",
                  )}&background=10b981&color=fff&size=80`}
                  alt={selectedAppointment.patientName || "Patient"}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#171717]">
                    {selectedAppointment.patientName || "Patient"}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full font-['Poppins:Medium',sans-serif] text-[12px] ${getStatusColor(
                      selectedAppointment.appointmentStatus,
                    )}`}
                  >
                    {getStatusLabel(selectedAppointment.appointmentStatus)}
                  </span>
                </div>
              </div>
            </div>

            {/* Appointment Details */}
            <div className="space-y-4 bg-green-50 rounded-xl p-4">
              {(selectedAppointment.patientComplaint ||
                selectedAppointment.reason) && (
                <div className="flex items-start gap-2">
                  <User className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[12px] text-gray-500 mb-0.5">
                      Reason
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {selectedAppointment.patientComplaint ||
                        selectedAppointment.reason}
                    </p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-2">
                <Calendar className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[12px] text-gray-500 mb-0.5">
                    Date & Time
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                    {formatDate(selectedAppointment.appointmentDate)} at{" "}
                    {formatTime(selectedAppointment.appointmentTime)}
                  </p>
                </div>
              </div>
              {selectedAppointment.location && (
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[12px] text-gray-500 mb-0.5">
                      Location
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {selectedAppointment.location}
                    </p>
                  </div>
                </div>
              )}
              {selectedAppointment.phone && (
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[12px] text-gray-500 mb-0.5">
                      Contact
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {selectedAppointment.phone}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-gray-100 mt-6">
              <button
                onClick={() => setSelectedAppointment(null)}
                className="w-full px-6 py-3 rounded-lg bg-green-600 text-white font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] hover:bg-green-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
