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

const mockPendingRequests = [
  {
    id: "1",
    patientName: "Sarah Johnson",
    age: 45,
    gender: "Female",
    date: "January 28, 2026",
    time: "10:00 AM - 11:00 AM",
    location: "Medical Center, Room 203",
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
    reason: "Follow-up Consultation",
    phone: "+1 (555) 234-5678",
    symptoms:
      "Follow-up for previous consultation regarding back pain. Pain has reduced but still present.",
    medicalHistory: ["Lower Back Pain"],
  },
  {
    id: "3",
    patientName: "Lisa Anderson",
    age: 38,
    gender: "Female",
    date: "January 30, 2026",
    time: "9:00 AM - 10:00 AM",
    location: "Medical Center, Room 203",
    reason: "Annual Physical",
    phone: "+1 (555) 567-8901",
    symptoms:
      "Annual physical examination. No specific concerns, just routine checkup.",
    medicalHistory: ["No significant medical history"],
  },
];

export function PendingRequestsPage() {
  const [requests, setRequests] = useState(mockPendingRequests);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const handleAccept = (id) => {
    setRequests(requests.filter((req) => req.id !== id));
    setSelectedRequest(null);
  };

  const handleDecline = (id) => {
    setRequests(requests.filter((req) => req.id !== id));
    setSelectedRequest(null);
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-['Poppins:SemiBold',sans-serif] text-[20px] sm:text-[24px] lg:text-[28px] text-[#171717] mb-1">
            Pending Requests
          </h1>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] sm:text-[14px] text-gray-500">
            Review and respond to appointment requests
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-full">
          <AlertCircle className="w-4 h-4 text-yellow-600" />
          <span className="font-['Poppins:SemiBold',sans-serif] text-[13px] sm:text-[14px] text-yellow-700">
            {requests.length} Pending
          </span>
        </div>
      </div>

      {/* Requests List */}
      {requests.length === 0 ? (
        <div className="bg-white rounded-xl lg:rounded-2xl p-8 lg:p-12 border border-gray-100 text-center">
          <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 lg:w-10 lg:h-10 text-gray-400" />
          </div>
          <h3 className="font-['Poppins:SemiBold',sans-serif] text-[16px] lg:text-[18px] text-[#171717] mb-2">
            No Pending Requests
          </h3>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-500">
            You're all caught up! No appointment requests to review at the
            moment.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {requests.map((request) => (
            <div
              key={request.id}
              className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border-2 border-yellow-200 hover:border-yellow-400 hover:shadow-lg transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Patient Info */}
                <div className="flex items-start gap-3 lg:gap-4 flex-1">
                  <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
                      alt={request.patientName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717] mb-1">
                          {request.patientName}
                        </h3>
                        <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                          {request.age} years • {request.gender}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full font-['Poppins:Medium',sans-serif] text-[11px] lg:text-[12px] whitespace-nowrap">
                        Pending
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <User className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                        <span className="font-['Poppins:Medium',sans-serif] text-[12px] lg:text-[13px]">
                          {request.reason}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                        <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px]">
                          {request.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                        <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px]">
                          {request.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                        <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px]">
                          {request.location}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex lg:flex-col gap-2 lg:gap-3">
                  <button
                    onClick={() => setSelectedRequest(request)}
                    className="flex-1 lg:flex-none lg:w-[140px] px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-gray-50 transition-colors"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleAccept(request.id)}
                    className="flex-1 lg:flex-none lg:w-[140px] px-4 py-2.5 rounded-lg bg-green-600 text-white font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    Accept
                  </button>
                  <button
                    onClick={() => handleDecline(request.id)}
                    className="flex-1 lg:flex-none lg:w-[140px] px-4 py-2.5 rounded-lg bg-red-600 text-white font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Decline
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Patient Details Modal */}
      {selectedRequest && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedRequest(null)}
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
                  Review patient information before accepting
                </p>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Patient Info */}
            <div className="flex items-start gap-4 mb-6 pb-6 border-b border-gray-100">
              <div className="w-20 h-20 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
                  alt={selectedRequest.patientName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#171717] mb-2">
                  {selectedRequest.patientName}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-600">
                    <span className="text-gray-500">Age:</span>{" "}
                    {selectedRequest.age} years
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-600">
                    <span className="text-gray-500">Gender:</span>{" "}
                    {selectedRequest.gender}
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
                <div className="space-y-2 bg-yellow-50 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      <span className="font-['Poppins:SemiBold',sans-serif]">
                        Reason:
                      </span>{" "}
                      {selectedRequest.reason}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {selectedRequest.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {selectedRequest.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {selectedRequest.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {selectedRequest.phone}
                    </span>
                  </div>
                </div>
              </div>

              {selectedRequest.symptoms && (
                <div>
                  <h4 className="font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] text-[#171717] mb-2">
                    Symptoms / Notes
                  </h4>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-600 bg-gray-50 rounded-lg p-4">
                    {selectedRequest.symptoms}
                  </p>
                </div>
              )}

              {selectedRequest.medicalHistory &&
                selectedRequest.medicalHistory.length > 0 && (
                  <div>
                    <h4 className="font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] text-[#171717] mb-2">
                      Medical History
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedRequest.medicalHistory.map((item, index) => (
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

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100">
              <button
                onClick={() => setSelectedRequest(null)}
                className="flex-1 px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-['Poppins:Medium',sans-serif] text-[14px] lg:text-[15px] hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => handleDecline(selectedRequest.id)}
                className="flex-1 px-6 py-3 rounded-lg bg-red-600 text-white font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
                Decline Request
              </button>
              <button
                onClick={() => handleAccept(selectedRequest.id)}
                className="flex-1 px-6 py-3 rounded-lg bg-green-600 text-white font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                Accept Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
