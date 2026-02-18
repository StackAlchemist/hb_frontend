/* eslint-disable react-hooks/exhaustive-deps */
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  User,
  History,
  Loader,
  Filter,
  ChevronDown,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import doctorService from "../services/api/doctorService";

const ImageWithFallback = ({ src, alt, className }) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center`}
      >
        <span className="text-purple-600 font-semibold text-lg">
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
 * Returns true if the appointment is in the past (date passed, or today with time passed).
 */
const isPastAppointment = (apt) => {
  const now = new Date();
  const aptDate = new Date(apt.appointmentDate);

  const todayMidnight = new Date(now);
  todayMidnight.setHours(0, 0, 0, 0);

  const aptDateMidnight = new Date(aptDate);
  aptDateMidnight.setHours(0, 0, 0, 0);

  if (aptDateMidnight < todayMidnight) return true;

  if (aptDateMidnight.getTime() === todayMidnight.getTime()) {
    const [hours, minutes] = (apt.appointmentTime || "00:00")
      .split(":")
      .map(Number);
    const aptDateTime = new Date(aptDate);
    aptDateTime.setHours(hours, minutes, 0, 0);
    return aptDateTime < now;
  }

  return false;
};

const formatTime = (timeString) => {
  if (!timeString) return "Time N/A";
  if (timeString.match(/^\d{2}:\d{2}$/)) {
    const [h, m] = timeString.split(":").map(Number);
    const ampm = h >= 12 ? "PM" : "AM";
    const displayH = h % 12 || 12;
    return `${displayH}:${m.toString().padStart(2, "0")} ${ampm}`;
  }
  return timeString;
};

const formatDate = (dateString) => {
  if (!dateString) return "Date N/A";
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

const getStatusConfig = (status) => {
  switch (status?.toLowerCase()) {
    case "approved":
    case "confirmed":
    case "completed":
      return {
        color: "bg-green-100 text-green-700 border-green-200",
        icon: <CheckCircle className="w-3.5 h-3.5" />,
        label: status === "completed" ? "Completed" : "Approved",
      };
    case "cancelled":
      return {
        color: "bg-red-100 text-red-700 border-red-200",
        icon: <XCircle className="w-3.5 h-3.5" />,
        label: "Cancelled",
      };
    case "rejected":
      return {
        color: "bg-red-100 text-red-700 border-red-200",
        icon: <XCircle className="w-3.5 h-3.5" />,
        label: "Rejected",
      };
    case "pending":
      return {
        color: "bg-yellow-100 text-yellow-700 border-yellow-200",
        icon: <AlertCircle className="w-3.5 h-3.5" />,
        label: "Pending (Expired)",
      };
    default:
      return {
        color: "bg-gray-100 text-gray-700 border-gray-200",
        icon: <History className="w-3.5 h-3.5" />,
        label: status || "Past",
      };
  }
};

const FILTER_OPTIONS = [
  { value: "all", label: "All History" },
  { value: "approved", label: "Completed" },
  { value: "cancelled", label: "Cancelled/Rejected" },
  { value: "pending", label: "Expired Pending" },
  { value: "month", label: "Last 30 Days" },
];

export function AppointmentHistoryPage() {
  const { user } = useAuth();
  const [allHistory, setAllHistory] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  useEffect(() => {
    loadHistory();
  }, [user]);

  const loadHistory = async () => {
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

        // Only keep past appointments
        const past = appointments.filter((apt) => isPastAppointment(apt));

        // Sort newest first
        past.sort((a, b) => {
          const dateA = new Date(a.appointmentDate);
          const dateB = new Date(b.appointmentDate);
          if (dateB.getTime() !== dateA.getTime()) return dateB - dateA;
          return (b.appointmentTime || "").localeCompare(
            a.appointmentTime || "",
          );
        });

        setAllHistory(past);
      }
    } catch (error) {
      console.error("Error loading history:", error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredHistory = () => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(now.getDate() - 30);

    switch (activeFilter) {
      case "approved":
        return allHistory.filter(
          (apt) =>
            apt.appointmentStatus === "approved" ||
            apt.appointmentStatus === "confirmed" ||
            apt.appointmentStatus === "completed",
        );
      case "cancelled":
        return allHistory.filter(
          (apt) =>
            apt.appointmentStatus === "cancelled" ||
            apt.appointmentStatus === "rejected",
        );
      case "pending":
        return allHistory.filter((apt) => apt.appointmentStatus === "pending");
      case "month":
        return allHistory.filter((apt) => {
          const aptDate = new Date(apt.appointmentDate);
          return aptDate >= thirtyDaysAgo;
        });
      default:
        return allHistory;
    }
  };

  const filtered = getFilteredHistory();

  // Group by month-year
  const groupedByMonth = filtered.reduce((acc, apt) => {
    const date = new Date(apt.appointmentDate);
    const monthKey = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
    });
    if (!acc[monthKey]) acc[monthKey] = [];
    acc[monthKey].push(apt);
    return acc;
  }, {});

  const sortedMonthKeys = Object.keys(groupedByMonth).sort(
    (a, b) => new Date(b + " 1") - new Date(a + " 1"),
  );

  const activeFilterLabel =
    FILTER_OPTIONS.find((f) => f.value === activeFilter)?.label ||
    "All History";

  // Stats
  const totalCompleted = allHistory.filter(
    (a) =>
      a.appointmentStatus === "approved" ||
      a.appointmentStatus === "confirmed" ||
      a.appointmentStatus === "completed",
  ).length;
  const totalCancelled = allHistory.filter(
    (a) =>
      a.appointmentStatus === "cancelled" || a.appointmentStatus === "rejected",
  ).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader className="w-8 h-8 text-purple-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-['Poppins:SemiBold',sans-serif] text-[20px] sm:text-[24px] lg:text-[28px] text-[#171717] mb-1">
            Appointment History
          </h1>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] sm:text-[14px] text-gray-500">
            Past consultations and appointment records
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 border border-purple-200 rounded-full">
          <History className="w-4 h-4 text-purple-600" />
          <span className="font-['Poppins:SemiBold',sans-serif] text-[13px] sm:text-[14px] text-purple-700">
            {allHistory.length} Records
          </span>
        </div>
      </div>

      {/* Summary Stats */}
      {allHistory.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[22px] lg:text-[26px] text-[#171717]">
              {allHistory.length}
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500">
              Total
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-green-100 text-center">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[22px] lg:text-[26px] text-green-600">
              {totalCompleted}
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500">
              Completed
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-red-100 text-center">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[22px] lg:text-[26px] text-red-600">
              {totalCancelled}
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500">
              Cancelled
            </p>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Desktop */}
        <div className="hidden sm:flex items-center gap-2 flex-wrap">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setActiveFilter(opt.value)}
              className={`px-4 py-2 rounded-full font-['Poppins:Medium',sans-serif] text-[13px] transition-colors border ${
                activeFilter === opt.value
                  ? "bg-purple-600 text-white border-purple-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-purple-400 hover:text-purple-600"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Mobile dropdown */}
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
            <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10 min-w-[200px]">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setActiveFilter(opt.value);
                    setShowFilterMenu(false);
                  }}
                  className={`w-full text-left px-4 py-3 font-['Poppins:Medium',sans-serif] text-[13px] transition-colors first:rounded-t-xl last:rounded-b-xl ${
                    activeFilter === opt.value
                      ? "bg-purple-600 text-white"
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

      {/* History List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl lg:rounded-2xl p-8 lg:p-12 border border-gray-100 text-center">
          <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-purple-50 flex items-center justify-center mx-auto mb-4">
            <History className="w-8 h-8 lg:w-10 lg:h-10 text-purple-400" />
          </div>
          <h3 className="font-['Poppins:SemiBold',sans-serif] text-[16px] lg:text-[18px] text-[#171717] mb-2">
            No History Found
          </h3>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-500">
            {activeFilter === "all"
              ? "No past appointments yet."
              : `No appointments match the "${activeFilterLabel}" filter.`}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {sortedMonthKeys.map((monthKey) => (
            <div key={monthKey} className="space-y-3">
              {/* Month Header */}
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-200"></div>
                <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full">
                  <Calendar className="w-4 h-4 text-purple-600" />
                  <span className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-purple-700">
                    {monthKey}
                  </span>
                  <span className="font-['Poppins:Regular',sans-serif] text-[12px] text-gray-500">
                    ({groupedByMonth[monthKey].length})
                  </span>
                </div>
                <div className="h-px flex-1 bg-gray-200"></div>
              </div>

              {/* Cards */}
              <div className="grid grid-cols-1 gap-3">
                {groupedByMonth[monthKey].map((apt) => {
                  const statusConfig = getStatusConfig(apt.appointmentStatus);
                  return (
                    <div
                      key={apt._id || apt.id}
                      className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                        {/* Patient Info */}
                        <div className="flex items-start gap-3 flex-1">
                          <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                            <ImageWithFallback
                              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                                apt.patientName || "Patient",
                              )}&background=7c3aed&color=fff&size=56`}
                              alt={apt.patientName || "Patient"}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h3 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717]">
                                {apt.patientName || "Patient"}
                              </h3>
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-['Poppins:Medium',sans-serif] text-[11px] lg:text-[12px] ${statusConfig.color}`}
                              >
                                {statusConfig.icon}
                                {statusConfig.label}
                              </span>
                            </div>

                            <div className="space-y-1.5">
                              {(apt.patientComplaint || apt.reason) && (
                                <div className="flex items-center gap-2 text-gray-600">
                                  <User className="w-3.5 h-3.5 text-purple-500 flex-shrink-0" />
                                  <span className="font-['Poppins:Medium',sans-serif] text-[12px] lg:text-[13px]">
                                    {apt.patientComplaint || apt.reason}
                                  </span>
                                </div>
                              )}
                              <div className="flex items-center gap-4 text-gray-500">
                                <div className="flex items-center gap-1.5">
                                  <Calendar className="w-3.5 h-3.5 text-purple-400" />
                                  <span className="font-['Poppins:Regular',sans-serif] text-[12px]">
                                    {formatDate(apt.appointmentDate)}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                                  <span className="font-['Poppins:Regular',sans-serif] text-[12px]">
                                    {formatTime(apt.appointmentTime)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* View Details Button */}
                        <div>
                          <button
                            onClick={() => setSelectedAppointment(apt)}
                            className="w-full lg:w-[140px] px-4 py-2.5 rounded-lg border border-purple-300 text-purple-700 font-['Poppins:Medium',sans-serif] text-[13px] hover:bg-purple-50 transition-colors"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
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
                  Appointment Record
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
                  )}&background=7c3aed&color=fff&size=80`}
                  alt={selectedAppointment.patientName || "Patient"}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#171717]">
                    {selectedAppointment.patientName || "Patient"}
                  </h3>
                  {(() => {
                    const sc = getStatusConfig(
                      selectedAppointment.appointmentStatus,
                    );
                    return (
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-['Poppins:Medium',sans-serif] text-[12px] ${sc.color}`}
                      >
                        {sc.icon}
                        {sc.label}
                      </span>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-3 bg-purple-50 rounded-xl p-4">
              {(selectedAppointment.patientComplaint ||
                selectedAppointment.reason) && (
                <div className="flex items-start gap-2">
                  <User className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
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
                <Calendar className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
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
                  <MapPin className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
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
                  <Phone className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[12px] text-gray-500 mb-0.5">
                      Patient Contact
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
                className="w-full px-6 py-3 rounded-lg bg-purple-600 text-white font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] hover:bg-purple-700 transition-colors"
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
