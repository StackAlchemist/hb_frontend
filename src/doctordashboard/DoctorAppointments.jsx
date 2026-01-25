import React, { useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Check,
  X,
  AlertCircle,
  User,
} from "lucide-react";

const ImageWithFallback = ({ src, alt, className }) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center`}
      >
        <span className="text-blue-600 font-semibold text-lg">
          {alt.charAt(0)}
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

const mockAppointments = [
  {
    id: "1",
    patientName: "Sarah Johnson",
    age: 45,
    gender: "Female",
    date: "January 28, 2026",
    time: "10:00 AM - 11:00 AM",
    location: "Medical Center, Room 203",
    status: "pending",
    reason: "Regular Checkup",
    phone: "+1 (555) 123-4567",
    symptoms:
      "Experiencing occasional headaches and fatigue. Would like a general health assessment.",
    medicalHistory: ["Hypertension", "Seasonal Allergies"],
  },
  {
    id: "2",
    patientName: "Michael Chen",
    age: 32,
    gender: "Male",
    date: "January 28, 2026",
    time: "2:30 PM - 3:30 PM",
    location: "Medical Center, Room 105",
    status: "pending",
    reason: "Follow-up Consultation",
    phone: "+1 (555) 234-5678",
    symptoms:
      "Follow-up for previous consultation regarding back pain. Pain has reduced but still present.",
    medicalHistory: ["Lower Back Pain"],
  },
  {
    id: "3",
    patientName: "Emily Rodriguez",
    age: 28,
    gender: "Female",
    date: "January 29, 2026",
    time: "11:15 AM - 12:00 PM",
    location: "Clinic, 5th Floor",
    status: "accepted",
    reason: "Skin Consultation",
    phone: "+1 (555) 345-6789",
    symptoms:
      "Persistent skin rash on arms and legs. Started about 2 weeks ago.",
    medicalHistory: ["Eczema"],
  },
  {
    id: "4",
    patientName: "James Wilson",
    age: 55,
    gender: "Male",
    date: "January 29, 2026",
    time: "3:45 PM - 4:30 PM",
    location: "Medical Center, Room 105",
    status: "accepted",
    reason: "Post-Surgery Follow-up",
    phone: "+1 (555) 456-7890",
    symptoms:
      "Post-surgery check. Recovery seems to be going well but want to ensure everything is on track.",
    medicalHistory: ["Knee Surgery - 2 months ago"],
  },
  {
    id: "5",
    patientName: "Lisa Anderson",
    age: 38,
    gender: "Female",
    date: "January 30, 2026",
    time: "9:00 AM - 10:00 AM",
    location: "Medical Center, Room 203",
    status: "pending",
    reason: "Annual Physical",
    phone: "+1 (555) 567-8901",
    symptoms:
      "Annual physical examination. No specific concerns, just routine checkup.",
    medicalHistory: ["No significant medical history"],
  },
  {
    id: "6",
    patientName: "Robert Martinez",
    age: 42,
    gender: "Male",
    date: "January 30, 2026",
    time: "2:00 PM - 3:00 PM",
    location: "Medical Center, Room 203",
    status: "accepted",
    reason: "Diabetes Management",
    phone: "+1 (555) 678-9012",
    symptoms:
      "Regular diabetes checkup. Blood sugar levels have been fluctuating.",
    medicalHistory: ["Type 2 Diabetes", "High Cholesterol"],
  },
];

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState(mockAppointments);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const handleAccept = (id) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status: "accepted" } : apt)),
    );
    if (selectedAppointment?.id === id) {
      setSelectedAppointment((prev) =>
        prev ? { ...prev, status: "accepted" } : null,
      );
    }
  };

  const handleCancel = (id) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === id ? { ...apt, status: "cancelled" } : apt,
      ),
    );
    if (selectedAppointment?.id === id) {
      setSelectedAppointment((prev) =>
        prev ? { ...prev, status: "cancelled" } : null,
      );
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
      accepted: "bg-green-100 text-green-700 border-green-200",
      cancelled: "bg-red-100 text-red-700 border-red-200",
    };

    const icons = {
      pending: <Clock className="w-3.5 h-3.5" />,
      accepted: <Check className="w-3.5 h-3.5" />,
      cancelled: <X className="w-3.5 h-3.5" />,
    };

    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium text-[11px] lg:text-[12px] ${styles[status]}`}
      >
        {icons[status]}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const pendingAppointments = appointments.filter(
    (apt) => apt.status === "pending",
  );
  const acceptedAppointments = appointments.filter(
    (apt) => apt.status === "accepted",
  );

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-semibold text-[20px] sm:text-[24px] lg:text-[28px] text-[#171717] mb-1">
            Appointment Requests
          </h1>
          <p className="text-[13px] sm:text-[14px] text-gray-500">
            Manage your patient appointments
          </p>
        </div>
        <div className="flex items-center gap-4 text-[13px] sm:text-[14px]">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-gray-600">
              Pending: {pendingAppointments.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-gray-600">
              Accepted: {acceptedAppointments.length}
            </span>
          </div>
        </div>
      </div>

      {/* Pending Appointments */}
      {pendingAppointments.length > 0 && (
        <div>
          <h2 className="font-semibold text-[17px] lg:text-[18px] text-[#171717] mb-3 lg:mb-4">
            Pending Requests ({pendingAppointments.length})
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4">
            {pendingAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-yellow-200 hover:border-yellow-400 transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                        alt={appointment.patientName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[15px] lg:text-[16px] text-[#171717] mb-1 truncate">
                        {appointment.patientName}
                      </h3>
                      <p className="text-[12px] lg:text-[13px] text-gray-500 mb-2">
                        {appointment.age} years • {appointment.gender}
                      </p>
                      {getStatusBadge(appointment.status)}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 text-[#0362f2] flex-shrink-0" />
                    <span className="font-medium text-[12px] lg:text-[13px] text-[#171717]">
                      {appointment.reason}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#0362f2] flex-shrink-0" />
                    <span className="text-[12px] lg:text-[13px] text-gray-600">
                      {appointment.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#0362f2] flex-shrink-0" />
                    <span className="text-[12px] lg:text-[13px] text-gray-600">
                      {appointment.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#0362f2] flex-shrink-0" />
                    <span className="text-[12px] lg:text-[13px] text-gray-600">
                      {appointment.location}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => setSelectedAppointment(appointment)}
                    className="flex-1 py-2.5 rounded-lg border border-gray-200 font-medium text-[13px] lg:text-[14px] text-gray-600 hover:border-[#0362f2] hover:text-[#0362f2] transition-colors"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleAccept(appointment.id)}
                    className="flex-1 py-2.5 rounded-lg bg-green-600 font-medium text-[13px] lg:text-[14px] text-white hover:bg-green-700 transition-colors"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleCancel(appointment.id)}
                    className="px-4 py-2.5 rounded-lg border border-red-200 font-medium text-[13px] lg:text-[14px] text-red-600 hover:bg-red-50 transition-colors"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Accepted Appointments */}
      {acceptedAppointments.length > 0 && (
        <div>
          <h2 className="font-semibold text-[17px] lg:text-[18px] text-[#171717] mb-3 lg:mb-4">
            Accepted Appointments ({acceptedAppointments.length})
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4">
            {acceptedAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-green-200 hover:border-green-400 transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                        alt={appointment.patientName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[15px] lg:text-[16px] text-[#171717] mb-1 truncate">
                        {appointment.patientName}
                      </h3>
                      <p className="text-[12px] lg:text-[13px] text-gray-500 mb-2">
                        {appointment.age} years • {appointment.gender}
                      </p>
                      {getStatusBadge(appointment.status)}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 text-[#0362f2] flex-shrink-0" />
                    <span className="font-medium text-[12px] lg:text-[13px] text-[#171717]">
                      {appointment.reason}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#0362f2] flex-shrink-0" />
                    <span className="text-[12px] lg:text-[13px] text-gray-600">
                      {appointment.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#0362f2] flex-shrink-0" />
                    <span className="text-[12px] lg:text-[13px] text-gray-600">
                      {appointment.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#0362f2] flex-shrink-0" />
                    <span className="text-[12px] lg:text-[13px] text-gray-600">
                      {appointment.location}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => setSelectedAppointment(appointment)}
                    className="flex-1 py-2.5 rounded-lg border border-[#0362f2] font-medium text-[13px] lg:text-[14px] text-[#0362f2] hover:bg-[#0362f2] hover:text-white transition-colors"
                  >
                    View Patient Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {appointments.length === 0 && (
        <div className="bg-white rounded-xl lg:rounded-2xl border border-gray-100 p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="font-semibold text-[16px] lg:text-[18px] text-gray-400 mb-2">
            No appointments yet
          </h3>
          <p className="text-[13px] lg:text-[14px] text-gray-400">
            Patient appointment requests will appear here
          </p>
        </div>
      )}

      {/* Patient Details Modal */}
      {selectedAppointment && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setSelectedAppointment(null)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl p-5 lg:p-6 max-w-2xl w-full shadow-xl my-8">
              {/* Header */}
              <div className="flex items-center justify-between mb-5 pb-5 border-b border-gray-100">
                <h3 className="font-semibold text-[18px] lg:text-[20px] text-[#171717]">
                  Patient Details
                </h3>
                <button
                  onClick={() => setSelectedAppointment(null)}
                  className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Patient Info */}
              <div className="flex items-center gap-4 mb-5 pb-5 border-b border-gray-100">
                <div className="w-20 h-20 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
                    alt={selectedAppointment.patientName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-[16px] lg:text-[18px] text-[#171717] mb-1">
                    {selectedAppointment.patientName}
                  </h4>
                  <p className="text-[13px] lg:text-[14px] text-gray-500 mb-2">
                    {selectedAppointment.age} years •{" "}
                    {selectedAppointment.gender}
                  </p>
                  {getStatusBadge(selectedAppointment.status)}
                </div>
              </div>

              {/* Appointment Details */}
              <div className="space-y-4 mb-5">
                <div>
                  <p className="font-semibold text-[13px] lg:text-[14px] text-gray-500 mb-1">
                    Reason for Visit
                  </p>
                  <p className="text-[14px] lg:text-[15px] text-[#171717]">
                    {selectedAppointment.reason}
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-[13px] lg:text-[14px] text-gray-500 mb-1">
                    Symptoms / Description
                  </p>
                  <p className="text-[14px] lg:text-[15px] text-[#171717] leading-relaxed">
                    {selectedAppointment.symptoms}
                  </p>
                </div>

                {selectedAppointment.medicalHistory &&
                  selectedAppointment.medicalHistory.length > 0 && (
                    <div>
                      <p className="font-semibold text-[13px] lg:text-[14px] text-gray-500 mb-2">
                        Medical History
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedAppointment.medicalHistory.map(
                          (condition, index) => (
                            <span
                              key={index}
                              className="px-3 py-1.5 bg-orange-50 border border-orange-200 rounded-lg font-medium text-[12px] lg:text-[13px] text-orange-700"
                            >
                              {condition}
                            </span>
                          ),
                        )}
                      </div>
                    </div>
                  )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="font-semibold text-[13px] lg:text-[14px] text-gray-500 mb-1">
                      Date & Time
                    </p>
                    <p className="text-[14px] lg:text-[15px] text-[#171717]">
                      {selectedAppointment.date}
                    </p>
                    <p className="text-[13px] lg:text-[14px] text-gray-600">
                      {selectedAppointment.time}
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold text-[13px] lg:text-[14px] text-gray-500 mb-1">
                      Appointment Type
                    </p>
                    <p className="text-[14px] lg:text-[15px] text-[#171717]">
                      In-Person Visit
                    </p>
                    <p className="text-[13px] lg:text-[14px] text-gray-600">
                      {selectedAppointment.location}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-[13px] lg:text-[14px] text-gray-500 mb-1">
                    Contact
                  </p>
                  <p className="text-[14px] lg:text-[15px] text-[#171717]">
                    {selectedAppointment.phone}
                  </p>
                </div>
              </div>

              {/* Actions */}
              {selectedAppointment.status === "pending" && (
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => {
                      handleCancel(selectedAppointment.id);
                    }}
                    className="flex-1 py-3 rounded-xl border border-red-200 font-medium text-[14px] text-red-600 hover:bg-red-50 transition-colors"
                  >
                    Decline Appointment
                  </button>
                  <button
                    onClick={() => {
                      handleAccept(selectedAppointment.id);
                    }}
                    className="flex-1 py-3 rounded-xl bg-green-600 font-semibold text-[14px] text-white hover:bg-green-700 transition-colors"
                  >
                    Accept Appointment
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
