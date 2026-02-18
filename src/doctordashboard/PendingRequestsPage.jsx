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
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import doctorService from "../services/api/doctorService";
import { toast } from "react-toastify";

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
      alt={alt || "Patient"}
      className={className}
      onError={() => setError(true)}
    />
  );
};

export function PendingRequestsPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  useEffect(() => {
    if (user?.id) {
      fetchPendingRequests();
    }
  }, [user]);

  const fetchPendingRequests = async () => {
    setLoading(true);
    try {
      const result = await doctorService.getAppointments(user.id);
      console.log("Fetched appointments:", result);

      // Extract appointments from response
      const appointments = result?.appointments || [];

      // Filter only pending appointments
      const pending = appointments.filter(
        (apt) =>
          apt?.status === "pending" || apt?.appointmentStatus === "pending",
      );

      setRequests(pending);
    } catch (error) {
      console.error("Error fetching requests:", error);
      toast.error("Failed to load pending requests");
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (appointmentId) => {
    setProcessingId(appointmentId);
    try {
      await doctorService.acceptAppointment(user.id, appointmentId);

      // Remove from pending list
      setRequests((prev) =>
        prev.filter((req) => (req.id || req._id) !== appointmentId),
      );

      if (
        selectedRequest &&
        (selectedRequest.id || selectedRequest._id) === appointmentId
      ) {
        setSelectedRequest(null);
      }

      toast.success("Appointment accepted successfully!");

      // Refresh to be sure
      setTimeout(() => fetchPendingRequests(), 500);
    } catch (error) {
      console.error("Error accepting appointment:", error);
      const message =
        error.response?.data?.message || "Failed to accept appointment";
      toast.error(message);
    } finally {
      setProcessingId(null);
    }
  };

  const handleDecline = async (appointmentId) => {
    setProcessingId(appointmentId);
    try {
      await doctorService.cancelAppointment(user.id, appointmentId);

      setRequests((prev) =>
        prev.filter((req) => (req.id || req._id) !== appointmentId),
      );

      if (
        selectedRequest &&
        (selectedRequest.id || selectedRequest._id) === appointmentId
      ) {
        setSelectedRequest(null);
      }

      toast.success("Appointment declined");

      // Refresh to be sure
      setTimeout(() => fetchPendingRequests(), 500);
    } catch (error) {
      console.error("Error declining appointment:", error);
      const message =
        error.response?.data?.message || "Failed to decline appointment";
      toast.error(message);
    } finally {
      setProcessingId(null);
    }
  };

  // Helper function to safely get request ID
  const getRequestId = (request) => {
    return request?.id || request?._id;
  };

  // Helper function to safely get patient name
  const getPatientName = (request) => {
    return request?.patientName || request?.patient?.name || "Patient";
  };

  // Helper function to safely get complaint/reason
  const getComplaint = (request) => {
    return request?.complaint || request?.reason || "General checkup";
  };

  // Helper function to safely get appointment date
  const getAppointmentDate = (request) => {
    const date = request?.appointmentDate || request?.date;
    return date ? new Date(date).toLocaleDateString() : "Date not set";
  };

  // Helper function to safely get appointment time
  const getAppointmentTime = (request) => {
    return request?.appointmentTime || request?.time || "Time not set";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading requests...</p>
        </div>
      </div>
    );
  }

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
          {requests.map((request) => {
            const requestId = getRequestId(request);
            const isProcessing = processingId === requestId;

            return (
              <div
                key={requestId}
                className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border-2 border-yellow-200 hover:border-yellow-400 hover:shadow-lg transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Patient Info */}
                  <div className="flex items-start gap-3 lg:gap-4 flex-1">
                    <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
                        alt={getPatientName(request)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717] mb-1">
                            {getPatientName(request)}
                          </h3>
                          <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                            Age: {request?.age || "N/A"} • Gender:{" "}
                            {request?.gender || "N/A"}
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
                            {getComplaint(request)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                          <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px]">
                            {getAppointmentDate(request)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                          <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px]">
                            {getAppointmentTime(request)}
                          </span>
                        </div>
                        {request?.location && (
                          <div className="flex items-center gap-2 text-gray-600">
                            <MapPin className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                            <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px]">
                              {request.location}
                            </span>
                          </div>
                        )}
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
                      onClick={() => handleAccept(requestId)}
                      disabled={isProcessing}
                      className="flex-1 lg:flex-none lg:w-[140px] px-4 py-2.5 rounded-lg bg-green-600 text-white font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <Check className="w-4 h-4" />
                          Accept
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleDecline(requestId)}
                      disabled={isProcessing}
                      className="flex-1 lg:flex-none lg:w-[140px] px-4 py-2.5 rounded-lg bg-red-600 text-white font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <X className="w-4 h-4" />
                          Decline
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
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
                  alt={getPatientName(selectedRequest)}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#171717] mb-2">
                  {getPatientName(selectedRequest)}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-600">
                    <span className="text-gray-500">Age:</span>{" "}
                    {selectedRequest?.age || "N/A"}
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-600">
                    <span className="text-gray-500">Gender:</span>{" "}
                    {selectedRequest?.gender || "N/A"}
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
                      {getComplaint(selectedRequest)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {getAppointmentDate(selectedRequest)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                      {getAppointmentTime(selectedRequest)}
                    </span>
                  </div>
                  {selectedRequest?.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                      <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                        {selectedRequest.location}
                      </span>
                    </div>
                  )}
                  {selectedRequest?.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                      <span className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-gray-700">
                        {selectedRequest.phone}
                      </span>
                    </div>
                  )}
                </div>
              </div>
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
                onClick={() => handleDecline(getRequestId(selectedRequest))}
                disabled={processingId === getRequestId(selectedRequest)}
                className="flex-1 px-6 py-3 rounded-lg bg-red-600 text-white font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {processingId === getRequestId(selectedRequest) ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <X className="w-5 h-5" />
                    Decline Request
                  </>
                )}
              </button>
              <button
                onClick={() => handleAccept(getRequestId(selectedRequest))}
                disabled={processingId === getRequestId(selectedRequest)}
                className="flex-1 px-6 py-3 rounded-lg bg-green-600 text-white font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {processingId === getRequestId(selectedRequest) ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <Check className="w-5 h-5" />
                    Accept Request
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
