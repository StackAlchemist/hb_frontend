import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  User,
  CheckCircle,
} from "lucide-react";
import { useState } from "react";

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

const mockScheduledAppointments = [
  {
    id: "1",
    patientName: "Emily Rodriguez",
    age: 28,
    gender: "Female",
    date: "January 29, 2026",
    time: "11:15 AM - 12:00 PM",
    location: "Clinic, 5th Floor",
    reason: "Skin Consultation",
    phone: "+1 (555) 345-6789",
    symptoms:
      "Persistent skin rash on arms and legs. Started about 2 weeks ago.",
    medicalHistory: ["Eczema"],
  },
  {
    id: "2",
    patientName: "James Wilson",
    age: 55,
    gender: "Male",
    date: "January 29, 2026",
    time: "3:45 PM - 4:30 PM",
    location: "Medical Center, Room 105",
    reason: "Post-Surgery Follow-up",
    phone: "+1 (555) 456-7890",
    symptoms:
      "Post-surgery check. Recovery seems to be going well but want to ensure everything is on track.",
    medicalHistory: ["Knee Surgery - 2 months ago"],
  },
  {
    id: "3",
    patientName: "Robert Martinez",
    age: 42,
    gender: "Male",
    date: "January 30, 2026",
    time: "2:00 PM - 3:00 PM",
    location: "Medical Center, Room 203",
    reason: "Diabetes Management",
    phone: "+1 (555) 678-9012",
    symptoms:
      "Regular diabetes checkup. Blood sugar levels have been fluctuating.",
    medicalHistory: ["Type 2 Diabetes", "High Cholesterol"],
  },
  {
    id: "4",
    patientName: "Jennifer Davis",
    age: 35,
    gender: "Female",
    date: "January 31, 2026",
    time: "10:30 AM - 11:30 AM",
    location: "Medical Center, Room 203",
    reason: "Prenatal Checkup",
    phone: "+1 (555) 789-0123",
    symptoms:
      "Regular prenatal appointment. Everything has been going well so far.",
    medicalHistory: ["Pregnancy - 20 weeks"],
  },
  {
    id: "5",
    patientName: "David Kim",
    age: 48,
    gender: "Male",
    date: "January 31, 2026",
    time: "1:00 PM - 2:00 PM",
    location: "Clinic, 5th Floor",
    reason: "Cardiac Consultation",
    phone: "+1 (555) 890-1234",
    symptoms: "Follow-up for heart health. Recent tests showed some concerns.",
    medicalHistory: ["High Blood Pressure", "Family History of Heart Disease"],
  },
];

export function SchedulePage() {
  const [appointments] = useState(mockScheduledAppointments);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // Group appointments by date
  const groupedAppointments = appointments.reduce((acc, apt) => {
    if (!acc[apt.date]) {
      acc[apt.date] = [];
    }
    acc[apt.date].push(apt);
    return acc;
  }, {});

  const sortedDates = Object.keys(groupedAppointments).sort((a, b) => {
    return new Date(a).getTime() - new Date(b).getTime();
  });

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-['Poppins:SemiBold',sans-serif] text-[20px] sm:text-[24px] lg:text-[28px] text-[#171717] mb-1">
            My Schedule
          </h1>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] sm:text-[14px] text-gray-500">
            View your confirmed appointments
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full">
          <CheckCircle className="w-4 h-4 text-green-600" />
          <span className="font-['Poppins:SemiBold',sans-serif] text-[13px] sm:text-[14px] text-green-700">
            {appointments.length} Scheduled
          </span>
        </div>
      </div>

      {/* Appointments by Date */}
      {appointments.length === 0 ? (
        <div className="bg-white rounded-xl lg:rounded-2xl p-8 lg:p-12 border border-gray-100 text-center">
          <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 lg:w-10 lg:h-10 text-gray-400" />
          </div>
          <h3 className="font-['Poppins:SemiBold',sans-serif] text-[16px] lg:text-[18px] text-[#171717] mb-2">
            No Scheduled Appointments
          </h3>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-500">
            You don't have any upcoming appointments scheduled yet.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {sortedDates.map((date) => (
            <div key={date} className="space-y-3">
              {/* Date Header */}
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-200"></div>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  <span className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                    {date}
                  </span>
                  <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                    ({groupedAppointments[date].length}{" "}
                    {groupedAppointments[date].length === 1
                      ? "appointment"
                      : "appointments"}
                    )
                  </span>
                </div>
                <div className="h-px flex-1 bg-gray-200"></div>
              </div>

              {/* Appointments for this date */}
              <div className="grid grid-cols-1 gap-4">
                {groupedAppointments[date].map((appointment) => (
                  <div
                    key={appointment.id}
                    className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border-2 border-green-200 hover:border-green-400 hover:shadow-lg transition-all"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      {/* Patient Info */}
                      <div className="flex items-start gap-3 lg:gap-4 flex-1">
                        <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                          <ImageWithFallback
                            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
                            alt={appointment.patientName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                              <h3 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717] mb-1">
                                {appointment.patientName}
                              </h3>
                              <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                                {appointment.age} years • {appointment.gender}
                              </p>
                            </div>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-['Poppins:Medium',sans-serif] text-[11px] lg:text-[12px] whitespace-nowrap">
                              Confirmed
                            </span>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-gray-600">
                              <User className="w-4 h-4 text-green-600 flex-shrink-0" />
                              <span className="font-['Poppins:Medium',sans-serif] text-[12px] lg:text-[13px]">
                                {appointment.reason}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <Clock className="w-4 h-4 text-green-600 flex-shrink-0" />
                              <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px]">
                                {appointment.time}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <MapPin className="w-4 h-4 text-green-600 flex-shrink-0" />
                              <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px]">
                                {appointment.location}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="flex lg:flex-col gap-2">
                        <button
                          onClick={() => setSelectedAppointment(appointment)}
                          className="flex-1 lg:flex-none lg:w-[160px] px-4 py-2.5 rounded-lg border-2 border-green-600 text-green-700 font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-green-50 transition-colors"
                        >
                          View Patient Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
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
                  Patient Details
                </h2>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-500">
                  Confirmed appointment information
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
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
                  alt={selectedAppointment.patientName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#171717]">
                    {selectedAppointment.patientName}
                  </h3>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-['Poppins:Medium',sans-serif] text-[12px]">
                    Confirmed
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-600">
                    <span className="text-gray-500">Age:</span>{" "}
                    {selectedAppointment.age} years
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-600">
                    <span className="text-gray-500">Gender:</span>{" "}
                    {selectedAppointment.gender}
                  </p>
                </div>
              </div>
            </div>

            {/* Appointment Details */}
            <div className="space-y-4 mb-6">
              <div>
                <h4 className="font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] text-[#171717] mb-2">
                  Appointment Information
                </h4>
                <div className="space-y-2 bg-green-50 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      <span className="font-['Poppins:SemiBold',sans-serif]">
                        Reason:
                      </span>{" "}
                      {selectedAppointment.reason}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {selectedAppointment.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {selectedAppointment.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {selectedAppointment.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {selectedAppointment.phone}
                    </span>
                  </div>
                </div>
              </div>

              {selectedAppointment.symptoms && (
                <div>
                  <h4 className="font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] text-[#171717] mb-2">
                    Symptoms / Notes
                  </h4>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-600 bg-gray-50 rounded-lg p-4">
                    {selectedAppointment.symptoms}
                  </p>
                </div>
              )}

              {selectedAppointment.medicalHistory &&
                selectedAppointment.medicalHistory.length > 0 && (
                  <div>
                    <h4 className="font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] text-[#171717] mb-2">
                      Medical History
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedAppointment.medicalHistory.map((item, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
            </div>

            {/* Modal Action */}
            <div className="pt-6 border-t border-gray-100">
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
