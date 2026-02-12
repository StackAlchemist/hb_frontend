/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Video,
  X,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useDataCache } from "../contexts/DataCacheContext";
import patientService from "../services/api/patientService";
import { toast } from "react-toastify";

function ImageWithFallback({ src, alt, className }) {
  // Generate consistent color based on the name
  const getInitialsColor = (name) => {
    const colors = [
      "from-blue-500 to-blue-600",
      "from-green-500 to-green-600",
      "from-purple-500 to-purple-600",
      "from-pink-500 to-pink-600",
      "from-indigo-500 to-indigo-600",
      "from-red-500 to-red-600",
      "from-yellow-500 to-yellow-600",
      "from-teal-500 to-teal-600",
      "from-orange-500 to-orange-600",
      "from-cyan-500 to-cyan-600",
    ];

    // Generate a consistent index based on the name
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = (hash << 5) - hash + name.charCodeAt(i);
      hash |= 0; // Convert to 32-bit integer
    }

    const index = Math.abs(hash) % colors.length;
    return colors[index];
  };

  // Get initials from name
  const getInitials = (name) => {
    if (!name || name === "Dr. Unknown") return "DR";

    // Handle titles like "Dr.", "Prof.", etc.
    const nameWithoutTitle = name.replace(
      /^(Dr\.|Prof\.|Mr\.|Mrs\.|Ms\.)\s*/i,
      "",
    );

    return nameWithoutTitle
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const initials = getInitials(alt);
  const gradientColor = getInitialsColor(alt);

  return (
    <div
      className={`${className} bg-gradient-to-br ${gradientColor} flex items-center justify-center text-white font-semibold shadow-sm`}
    >
      <span className="text-lg lg:text-xl">{initials}</span>
    </div>
  );
}

// Helper function to normalize appointment data from API
const normalizeAppointment = (apt) => {
  return {
    // Keep original fields
    ...apt,
    // Normalized fields
    id: apt._id || apt.id,
    _id: apt._id || apt.id,
    status: apt.appointmentStatus || apt.status || "pending",
    appointmentStatus: apt.appointmentStatus || apt.status,
    date: apt.appointmentDate || apt.date,
    appointmentDate: apt.appointmentDate || apt.date,
    time: apt.appointmentTime || apt.time,
    appointmentTime: apt.appointmentTime || apt.time,
    doctorName: apt.doctorName || apt.doctor?.name || "Dr. Unknown",
    doctorId: apt.doctorId || apt.doctor?._id || apt.doctor?.id,
    specialty: apt.specialty || apt.doctor?.specialization || "General",
    reason: apt.reason || apt.complaint || "",
    complaint: apt.complaint || apt.reason,
  };
};

const AppointmentsPage = () => {
  const { user } = useAuth();
  const { getCachedData, setCachedData, invalidateCache } = useDataCache();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [rawAppointments, setRawAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // Normalize appointments whenever raw data changes
  const appointments = rawAppointments.map(normalizeAppointment);

  // Fetch appointments on component mount
  useEffect(() => {
    fetchAppointments();
  }, [user]);

  const fetchAppointments = async (forceRefresh = false) => {
    if (!user?.id) return;

    setLoading(true);
    try {
      const response = await patientService.getAppointments(user.id, {
        useCache: !forceRefresh,
        getCachedData,
        setCachedData,
      });

      // Handle response - check both success flag and direct appointments array
      if (response.success) {
        setRawAppointments(response.appointments || []);
      } else if (response.appointments) {
        // Handle case where response is { appointments: [...] }
        setRawAppointments(response.appointments);
      } else if (Array.isArray(response)) {
        // Handle case where response is directly an array
        setRawAppointments(response);
      } else {
        setRawAppointments([]);
      }
    } catch (error) {
      console.error("Error fetching appointments:", error);
      // Only show error for real failures, not empty lists
      if (error.response?.status !== 404) {
        toast.error("Unable to load appointments");
      }
      setRawAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = async (appointmentId, doctorId) => {
    if (!user?.id || !appointmentId || !doctorId) {
      toast.error("Missing appointment information");
      return;
    }

    try {
      await patientService.cancelAppointment(user.id, doctorId, appointmentId, {
        invalidateCache,
      });

      // Update local state
      setRawAppointments((prev) =>
        prev.map((apt) => {
          const aptId = apt._id || apt.id;
          if (aptId === appointmentId) {
            return {
              ...apt,
              appointmentStatus: "cancelled",
              status: "cancelled",
            };
          }
          return apt;
        }),
      );

      toast.success("Appointment cancelled successfully");
      setCancellingId(null);

      // Refresh appointments to get latest data
      setTimeout(() => fetchAppointments(true), 500);
    } catch (error) {
      console.error("Error cancelling appointment:", error);
      toast.error(
        error.response?.data?.message || "Failed to cancel appointment",
      );
    }
  };

  const getStatusBadge = (status) => {
    // Normalize status to lowercase
    const normalizedStatus = status?.toLowerCase() || "pending";

    const styles = {
      confirmed: "bg-green-100 text-green-700 border-green-200",
      pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
      accepted: "bg-green-100 text-green-700 border-green-200",
      completed: "bg-blue-100 text-blue-700 border-blue-200",
      cancelled: "bg-red-100 text-red-700 border-red-200",
    };

    const icons = {
      confirmed: <CheckCircle className="w-3.5 h-3.5" />,
      pending: <Clock className="w-3.5 h-3.5" />,
      accepted: <CheckCircle className="w-3.5 h-3.5" />,
      completed: <CheckCircle className="w-3.5 h-3.5" />,
      cancelled: <X className="w-3.5 h-3.5" />,
    };

    const displayStatus = {
      confirmed: "Confirmed",
      pending: "Pending",
      accepted: "Confirmed",
      completed: "Completed",
      cancelled: "Cancelled",
    };

    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs lg:text-sm font-medium ${
          styles[normalizedStatus] || styles.pending
        }`}
      >
        {icons[normalizedStatus] || icons.pending}
        {displayStatus[normalizedStatus] ||
          (status
            ? status.charAt(0).toUpperCase() + status.slice(1)
            : "Pending")}
      </span>
    );
  };

  // Filter appointments
  const now = new Date();
  const upcomingAppointments = appointments.filter((apt) => {
    const aptDate = new Date(apt.date || apt.appointmentDate);
    return (
      aptDate >= now && apt.status !== "cancelled" && apt.status !== "completed"
    );
  });

  const pastAppointments = appointments.filter((apt) => {
    const aptDate = new Date(apt.date || apt.appointmentDate);
    return (
      aptDate < now || apt.status === "completed" || apt.status === "cancelled"
    );
  });

  const displayedAppointments =
    activeTab === "upcoming" ? upcomingAppointments : pastAppointments;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 lg:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-4 lg:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 mb-1">
              My Appointments
            </h1>
            <p className="text-sm sm:text-base text-gray-500">
              View and manage all your appointments
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-gray-500">
              <Calendar className="w-4 h-4" />
              <span className="text-sm sm:text-base">
                {displayedAppointments.length}{" "}
                {activeTab === "upcoming" ? "Upcoming" : "Past"}
              </span>
            </div>
            <button
              onClick={() => fetchAppointments(true)}
              className="p-2 hover:bg-gray-100 rounded-md transition-colors"
              title="Refresh appointments"
              disabled={loading}
            >
              <svg
                className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl lg:rounded-2xl border border-gray-100 p-1.5 flex gap-1.5">
          <button
            onClick={() => setActiveTab("upcoming")}
            className={`flex-1 py-2.5 lg:py-3 rounded-lg text-sm lg:text-base font-medium transition-all ${
              activeTab === "upcoming"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Upcoming ({upcomingAppointments.length})
          </button>
          <button
            onClick={() => setActiveTab("past")}
            className={`flex-1 py-2.5 lg:py-3 rounded-lg text-sm lg:text-base font-medium transition-all ${
              activeTab === "past"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Past ({pastAppointments.length})
          </button>
        </div>

        {/* Appointments List */}
        {displayedAppointments.length === 0 ? (
          <div className="bg-white rounded-xl lg:rounded-2xl border border-gray-100 p-12 text-center">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg lg:text-xl font-semibold text-gray-400 mb-2">
              No {activeTab} appointments
            </h3>
            <p className="text-sm lg:text-base text-gray-400">
              {activeTab === "upcoming"
                ? "You have no upcoming appointments scheduled."
                : "You have no past appointments to display."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4">
            {displayedAppointments.map((appointment) => (
              <div
                key={appointment.id || appointment._id}
                className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-gray-100 hover:border-gray-200 transition-all"
              >
                {/* Header with Doctor Info and Status */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop"
                        alt={appointment.doctorName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-1 truncate">
                        {appointment.doctorName}
                      </h3>
                      <p className="text-xs lg:text-sm text-blue-600 mb-2">
                        {appointment.specialty}
                      </p>
                      {getStatusBadge(appointment.status)}
                    </div>
                  </div>
                </div>

                {/* Appointment Details */}
                <div className="space-y-2.5 mb-4">
                  {/* Reason */}
                  {appointment.reason && (
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="w-3 h-3 text-blue-600" />
                      </div>
                      <span className="text-xs lg:text-sm text-gray-600 line-clamp-2">
                        {appointment.reason}
                      </span>
                    </div>
                  )}

                  {/* Date */}
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-3 h-3 text-blue-600" />
                    </div>
                    <span className="text-xs lg:text-sm text-gray-600">
                      {new Date(appointment.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>

                  {/* Time */}
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-3 h-3 text-blue-600" />
                    </div>
                    <span className="text-xs lg:text-sm text-gray-600">
                      {appointment.time || "Time TBD"}
                    </span>
                  </div>

                  {/* Location */}
                  {appointment.location && (
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-3 h-3 text-blue-600" />
                      </div>
                      <span className="text-xs lg:text-sm text-gray-600">
                        {appointment.location}
                      </span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                {activeTab === "upcoming" &&
                  appointment.status !== "cancelled" && (
                    <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                      <button
                        onClick={() => setSelectedAppointment(appointment)}
                        className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm lg:text-base font-medium text-gray-600 hover:border-blue-600 hover:text-blue-600 transition-colors"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() =>
                          setCancellingId(appointment.id || appointment._id)
                        }
                        className="flex-1 py-2.5 rounded-lg border border-red-200 text-sm lg:text-base font-medium text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
              </div>
            ))}
          </div>
        )}

        {/* Cancellation Confirmation Modal */}
        {cancellingId && (
          <>
            <div
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setCancellingId(null)}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-red-100 mx-auto mb-4">
                  <AlertCircle className="w-7 h-7 text-red-600" />
                </div>
                <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 text-center mb-2">
                  Cancel Appointment?
                </h3>
                <p className="text-sm lg:text-base text-gray-600 text-center mb-6">
                  Are you sure you want to cancel this appointment? This action
                  cannot be undone.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setCancellingId(null)}
                    className="flex-1 py-3 rounded-xl border border-gray-200 text-base font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    Keep Appointment
                  </button>
                  <button
                    onClick={() => {
                      const apt = appointments.find(
                        (a) => (a.id || a._id) === cancellingId,
                      );
                      if (apt) {
                        handleCancelAppointment(
                          apt.id || apt._id,
                          apt.doctorId,
                        );
                      }
                    }}
                    className="flex-1 py-3 rounded-xl bg-red-600 text-base font-semibold text-white hover:bg-red-700 transition-colors"
                  >
                    Yes, Cancel
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Appointment Details Modal */}
        {selectedAppointment && (
          <>
            <div
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setSelectedAppointment(null)}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
              <div className="bg-white rounded-2xl p-5 lg:p-6 max-w-lg w-full shadow-xl my-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-xl lg:text-2xl font-semibold text-gray-900">
                    Appointment Details
                  </h3>
                  <button
                    onClick={() => setSelectedAppointment(null)}
                    className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                {/* Doctor Info */}
                <div className="flex items-center gap-4 mb-5 pb-5 border-b border-gray-100">
                  <div className="w-20 h-20 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop"
                      alt={selectedAppointment.doctorName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h4 className="text-lg lg:text-xl font-semibold text-gray-900">
                        {selectedAppointment.doctorName}
                      </h4>
                      {getStatusBadge(selectedAppointment.status)}
                    </div>
                    <p className="text-sm lg:text-base text-blue-600">
                      {selectedAppointment.specialty}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-4 mb-6">
                  {selectedAppointment.reason && (
                    <div>
                      <p className="text-sm lg:text-base font-semibold text-gray-500 mb-1">
                        Reason for Visit
                      </p>
                      <p className="text-base lg:text-lg text-gray-900">
                        {selectedAppointment.reason}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm lg:text-base font-semibold text-gray-500 mb-1">
                        Date
                      </p>
                      <p className="text-base lg:text-lg text-gray-900">
                        {new Date(selectedAppointment.date).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm lg:text-base font-semibold text-gray-500 mb-1">
                        Time
                      </p>
                      <p className="text-base lg:text-lg text-gray-900">
                        {selectedAppointment.time || "Time TBD"}
                      </p>
                    </div>
                  </div>

                  {selectedAppointment.location && (
                    <div>
                      <p className="text-sm lg:text-base font-semibold text-gray-500 mb-1">
                        Location
                      </p>
                      <p className="text-base lg:text-lg text-gray-900">
                        {selectedAppointment.location}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                {activeTab === "upcoming" &&
                  selectedAppointment.status !== "cancelled" && (
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          setCancellingId(
                            selectedAppointment.id || selectedAppointment._id,
                          );
                          setSelectedAppointment(null);
                        }}
                        className="flex-1 py-3 rounded-xl border border-red-200 text-base font-medium text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Cancel Appointment
                      </button>
                    </div>
                  )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AppointmentsPage;
