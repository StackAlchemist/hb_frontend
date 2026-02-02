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
import patientService from "../services/api/patientService";
import { toast } from "react-toastify";

function ImageWithFallback({ src, alt, className }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`${className} bg-gray-200 flex items-center justify-center`}
      >
        <span className="text-gray-400 text-xl font-semibold">
          {alt.charAt(0).toUpperCase()}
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
}

const AppointmentsPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // Fetch appointments on component mount
  useEffect(() => {
    fetchAppointments();
  }, [user]);

  const fetchAppointments = async () => {
    if (!user?.id) return;

    setLoading(true);
    try {
      const response = await patientService.getAppointments(user.id);
      // Assuming response has appointments array
      setAppointments(response.appointments || response || []);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      toast.error("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = async (appointmentId, doctorId) => {
    if (!user?.id) return;

    try {
      await patientService.cancelAppointment(user.id, doctorId, appointmentId);

      // Update local state
      setAppointments((prev) =>
        prev.map((apt) =>
          apt.id === appointmentId || apt._id === appointmentId
            ? { ...apt, status: "cancelled" }
            : apt,
        ),
      );

      toast.success("Appointment cancelled successfully");
      setCancellingId(null);
    } catch (error) {
      console.error("Error cancelling appointment:", error);
      toast.error(
        error.response?.data?.message || "Failed to cancel appointment",
      );
    }
  };

  const getStatusBadge = (status) => {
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

    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs lg:text-sm font-medium ${styles[status] || styles.pending}`}
      >
        {icons[status] || icons.pending}
        {status ? status.charAt(0).toUpperCase() + status.slice(1) : "Pending"}
      </span>
    );
  };

  // Filter appointments
  const now = new Date();
  const upcomingAppointments = appointments.filter((apt) => {
    const aptDate = new Date(apt.appointmentDate || apt.date);
    return (
      aptDate >= now && apt.status !== "cancelled" && apt.status !== "completed"
    );
  });

  const pastAppointments = appointments.filter((apt) => {
    const aptDate = new Date(apt.appointmentDate || apt.date);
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
          <div className="flex items-center gap-2 text-gray-500">
            <Calendar className="w-4 h-4" />
            <span className="text-sm sm:text-base">
              {displayedAppointments.length}{" "}
              {activeTab === "upcoming" ? "Upcoming" : "Past"}
            </span>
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
                        alt={
                          appointment.doctorName ||
                          appointment.doctor?.name ||
                          "Doctor"
                        }
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-1 truncate">
                        {appointment.doctorName ||
                          appointment.doctor?.name ||
                          "Dr. Unknown"}
                      </h3>
                      <p className="text-xs lg:text-sm text-blue-600 mb-2">
                        {appointment.specialty ||
                          appointment.doctor?.specialization ||
                          "General"}
                      </p>
                      {getStatusBadge(appointment.status)}
                    </div>
                  </div>
                </div>

                {/* Appointment Details */}
                <div className="space-y-2.5 mb-4">
                  {/* Reason */}
                  {(appointment.reason || appointment.complaint) && (
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="w-3 h-3 text-blue-600" />
                      </div>
                      <span className="text-xs lg:text-sm text-gray-600">
                        {appointment.reason || appointment.complaint}
                      </span>
                    </div>
                  )}

                  {/* Date */}
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-3 h-3 text-blue-600" />
                    </div>
                    <span className="text-xs lg:text-sm text-gray-600">
                      {new Date(
                        appointment.appointmentDate || appointment.date,
                      ).toLocaleDateString("en-US", {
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
                      {appointment.appointmentTime ||
                        appointment.time ||
                        "Time TBD"}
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
                          apt.doctorId || apt.doctor?._id || apt.doctor?.id,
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
                      alt={
                        selectedAppointment.doctorName ||
                        selectedAppointment.doctor?.name
                      }
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h4 className="text-lg lg:text-xl font-semibold text-gray-900">
                        {selectedAppointment.doctorName ||
                          selectedAppointment.doctor?.name}
                      </h4>
                      {getStatusBadge(selectedAppointment.status)}
                    </div>
                    <p className="text-sm lg:text-base text-blue-600">
                      {selectedAppointment.specialty ||
                        selectedAppointment.doctor?.specialization}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-4 mb-6">
                  {(selectedAppointment.reason ||
                    selectedAppointment.complaint) && (
                    <div>
                      <p className="text-sm lg:text-base font-semibold text-gray-500 mb-1">
                        Reason for Visit
                      </p>
                      <p className="text-base lg:text-lg text-gray-900">
                        {selectedAppointment.reason ||
                          selectedAppointment.complaint}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm lg:text-base font-semibold text-gray-500 mb-1">
                        Date
                      </p>
                      <p className="text-base lg:text-lg text-gray-900">
                        {new Date(
                          selectedAppointment.appointmentDate ||
                            selectedAppointment.date,
                        ).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm lg:text-base font-semibold text-gray-500 mb-1">
                        Time
                      </p>
                      <p className="text-base lg:text-lg text-gray-900">
                        {selectedAppointment.appointmentTime ||
                          selectedAppointment.time}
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
