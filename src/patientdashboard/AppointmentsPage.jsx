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
import { useState } from "react";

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

const mockAppointments = [
  {
    id: "1",
    doctorName: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    date: "January 28, 2026",
    time: "10:00 AM - 11:00 AM",
    type: "in-person",
    location: "Medical Center, Room 203",
    status: "confirmed",
    isPast: false,
    reason: "Regular Checkup",
    phone: "+1 (555) 123-4567",
  },
  {
    id: "2",
    doctorName: "Dr. Michael Chen",
    specialty: "Pediatrician",
    date: "January 30, 2026",
    time: "2:30 PM - 3:30 PM",
    type: "video",
    status: "confirmed",
    isPast: false,
    reason: "Follow-up Consultation",
    phone: "+1 (555) 234-5678",
  },
  {
    id: "3",
    doctorName: "Dr. Emily Rodriguez",
    specialty: "Dermatologist",
    date: "February 2, 2026",
    time: "11:15 AM - 12:00 PM",
    type: "in-person",
    location: "Skin Care Clinic, 5th Floor",
    status: "pending",
    isPast: false,
    reason: "Skin Consultation",
    phone: "+1 (555) 345-6789",
  },
  {
    id: "4",
    doctorName: "Dr. James Wilson",
    specialty: "Orthopedic Surgeon",
    date: "February 5, 2026",
    time: "3:45 PM - 4:30 PM",
    type: "in-person",
    location: "Orthopedic Center, Room 105",
    status: "confirmed",
    isPast: false,
    reason: "Post-Surgery Follow-up",
    phone: "+1 (555) 456-7890",
  },
  {
    id: "5",
    doctorName: "Dr. Alexandra Boje",
    specialty: "Orthopedic",
    date: "January 20, 2026",
    time: "9:00 AM - 10:00 AM",
    type: "in-person",
    location: "Medical Center, Room 301",
    status: "completed",
    isPast: true,
    reason: "Knee Pain Assessment",
    phone: "+1 (555) 567-8901",
  },
  {
    id: "6",
    doctorName: "Dr. Robert Martinez",
    specialty: "General Practitioner",
    date: "January 15, 2026",
    time: "1:00 PM - 2:00 PM",
    type: "video",
    status: "completed",
    isPast: true,
    reason: "Annual Physical",
    phone: "+1 (555) 678-9012",
  },
  {
    id: "7",
    doctorName: "Dr. Lisa Anderson",
    specialty: "Dentist",
    date: "January 10, 2026",
    time: "10:30 AM - 11:30 AM",
    type: "in-person",
    location: "Dental Clinic, 2nd Floor",
    status: "completed",
    isPast: true,
    reason: "Teeth Cleaning",
    phone: "+1 (555) 789-0123",
  },
  {
    id: "8",
    doctorName: "Dr. David Thompson",
    specialty: "Cardiologist",
    date: "January 5, 2026",
    time: "4:00 PM - 5:00 PM",
    type: "in-person",
    location: "Heart Center, Room 402",
    status: "cancelled",
    isPast: true,
    reason: "Heart Health Checkup",
    phone: "+1 (555) 890-1234",
  },
];

const AppointmentsPage = () => {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [appointments, setAppointments] = useState(mockAppointments);
  const [cancellingId, setCancellingId] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const upcomingAppointments = appointments.filter(
    (apt) => !apt.isPast && apt.status !== "cancelled",
  );
  const pastAppointments = appointments.filter((apt) => apt.isPast);

  const handleCancelAppointment = (id) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === id ? { ...apt, status: "cancelled" } : apt,
      ),
    );
    setCancellingId(null);
  };

  const getStatusBadge = (status) => {
    const styles = {
      confirmed: "bg-green-100 text-green-700 border-green-200",
      pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
      completed: "bg-blue-100 text-blue-700 border-blue-200",
      cancelled: "bg-red-100 text-red-700 border-red-200",
    };

    const icons = {
      confirmed: <CheckCircle className="w-3.5 h-3.5" />,
      pending: <Clock className="w-3.5 h-3.5" />,
      completed: <CheckCircle className="w-3.5 h-3.5" />,
      cancelled: <X className="w-3.5 h-3.5" />,
    };

    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs lg:text-sm font-medium ${styles[status]}`}
      >
        {icons[status]}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const displayedAppointments =
    activeTab === "upcoming" ? upcomingAppointments : pastAppointments;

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
                key={appointment.id}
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
                      <span className="text-xs lg:text-sm text-gray-600">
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
                      {appointment.date}
                    </span>
                  </div>

                  {/* Time */}
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-3 h-3 text-blue-600" />
                    </div>
                    <span className="text-xs lg:text-sm text-gray-600">
                      {appointment.time}
                    </span>
                  </div>

                  {/* Type & Location */}
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      {appointment.type === "video" ? (
                        <Video className="w-3 h-3 text-blue-600" />
                      ) : (
                        <MapPin className="w-3 h-3 text-blue-600" />
                      )}
                    </div>
                    <span className="text-xs lg:text-sm text-gray-600">
                      {appointment.type === "video"
                        ? "Video Consultation"
                        : appointment.location}
                    </span>
                  </div>

                  {/* Phone */}
                  {appointment.phone && (
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-3 h-3 text-blue-600" />
                      </div>
                      <span className="text-xs lg:text-sm text-gray-600">
                        {appointment.phone}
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
                        onClick={() => setCancellingId(appointment.id)}
                        className="flex-1 py-2.5 rounded-lg border border-red-200 text-sm lg:text-base font-medium text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  )}

                {activeTab === "past" && appointment.status === "completed" && (
                  <div className="pt-3 border-t border-gray-100">
                    <button className="w-full py-2.5 rounded-lg border border-gray-200 text-sm lg:text-base font-medium text-gray-600 hover:border-blue-600 hover:text-blue-600 transition-colors">
                      Book Again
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
                    onClick={() => handleCancelAppointment(cancellingId)}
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
                    <h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-1">
                      {selectedAppointment.doctorName}
                    </h4>
                    <p className="text-sm lg:text-base text-blue-600 mb-2">
                      {selectedAppointment.specialty}
                    </p>
                    {getStatusBadge(selectedAppointment.status)}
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
                        {selectedAppointment.date}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm lg:text-base font-semibold text-gray-500 mb-1">
                        Time
                      </p>
                      <p className="text-base lg:text-lg text-gray-900">
                        {selectedAppointment.time}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm lg:text-base font-semibold text-gray-500 mb-1">
                      Appointment Type
                    </p>
                    <p className="text-base lg:text-lg text-gray-900">
                      {selectedAppointment.type === "video"
                        ? "Video Consultation"
                        : "In-Person Visit"}
                    </p>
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

                  {selectedAppointment.phone && (
                    <div>
                      <p className="text-sm lg:text-base font-semibold text-gray-500 mb-1">
                        Contact
                      </p>
                      <p className="text-base lg:text-lg text-gray-900">
                        {selectedAppointment.phone}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                {!selectedAppointment.isPast &&
                  selectedAppointment.status !== "cancelled" && (
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          setCancellingId(selectedAppointment.id);
                          setSelectedAppointment(null);
                        }}
                        className="flex-1 py-3 rounded-xl border border-red-200 text-base font-medium text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Cancel Appointment
                      </button>
                      <button className="flex-1 py-3 rounded-xl bg-blue-600 text-base font-semibold text-white hover:bg-blue-700 transition-colors">
                        Reschedule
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
