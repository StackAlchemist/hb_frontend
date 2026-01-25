import {
  Calendar,
  Clock,
  Users,
  CheckCircle,
  AlertCircle,
  User,
  ArrowRight,
  MapPin,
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

const StarIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>
);

const upcomingAppointments = [
  {
    id: "1",
    patientName: "Emily Rodriguez",
    reason: "Skin Consultation",
    date: "January 29, 2026",
    time: "11:15 AM",
    location: "Clinic, 5th Floor",
    status: "accepted",
  },
  {
    id: "2",
    patientName: "James Wilson",
    reason: "Post-Surgery Follow-up",
    date: "January 29, 2026",
    time: "3:45 PM",
    location: "Medical Center, Room 105",
    status: "accepted",
  },
];

const pendingRequests = [
  {
    id: "1",
    patientName: "Sarah Johnson",
    reason: "Regular Checkup",
    date: "January 28, 2026",
    time: "10:00 AM",
  },
  {
    id: "2",
    patientName: "Michael Chen",
    reason: "Follow-up Consultation",
    date: "January 28, 2026",
    time: "2:30 PM",
  },
];

export function DoctorOverview({ onNavigate }) {
  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-['Poppins:SemiBold',sans-serif] text-[20px] sm:text-[24px] lg:text-[28px] text-[#171717] mb-1">
            Welcome, Dr. Alexandra!
          </h1>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] sm:text-[14px] text-gray-500">
            Here's your schedule overview for today
          </p>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <Calendar className="w-4 h-4" />
          <span className="font-['Poppins:Regular',sans-serif] text-[13px] sm:text-[14px]">
            January 25, 2026
          </span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <AlertCircle className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] mb-1">
            {pendingRequests.length}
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
            {upcomingAppointments.length}
          </p>
          <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-white/80">
            Accepted Today
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <Users className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] mb-1">
            127
          </p>
          <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-white/80">
            Total Patients
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <Clock className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] mb-1">
            12
          </p>
          <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-white/80">
            Years Experience
          </p>
        </div>
      </div>

      {/* Main Action Cards */}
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
              onClick={() => onNavigate?.("pending")}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-yellow-600 flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          <div className="space-y-2.5">
            {pendingRequests.map((request) => (
              <div
                key={request.id}
                className="bg-yellow-50 rounded-lg p-3 border border-yellow-100"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                      alt={request.patientName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717] truncate">
                      {request.patientName}
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500">
                      {request.reason}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-3.5 h-3.5 text-yellow-600" />
                  <span className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px]">
                    {request.date} • {request.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigate?.("pending")}
            className="w-full mt-4 py-2.5 rounded-lg border border-yellow-600 text-yellow-700 font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-yellow-600 hover:text-white transition-colors"
          >
            Review Requests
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
                  Upcoming appointments
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate?.("schedule")}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-green-600 flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          <div className="space-y-2.5">
            {upcomingAppointments.map((apt) => (
              <div
                key={apt.id}
                className="bg-green-50 rounded-lg p-3 border border-green-100"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                      alt={apt.patientName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717] truncate">
                      {apt.patientName}
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500">
                      {apt.reason}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-3.5 h-3.5 text-green-600" />
                  <span className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px]">
                    {apt.date} • {apt.time}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-3.5 h-3.5 text-green-600" />
                  <span className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px]">
                    {apt.location}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigate?.("schedule")}
            className="w-full mt-4 py-2.5 rounded-lg border border-green-600 text-green-700 font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-green-600 hover:text-white transition-colors"
          >
            View All Appointments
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
              onClick={() => onNavigate?.("profile")}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-[#0362f2] flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop"
                alt="Dr. Alexandra Boje"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div>
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] lg:text-[18px] text-[#171717] mb-1">
                    Dr. Alexandra Boje
                  </p>
                  <p className="font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] text-[#0362f2] mb-2">
                    Orthopedic Surgeon
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                    License: MD-123456
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#0362f2]">
                    $150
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
                    12 years
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500 mb-1">
                    Total Patients
                  </p>
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717]">
                    127
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 col-span-2 sm:col-span-1">
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500 mb-1">
                    Rating
                  </p>
                  <div className="flex items-center gap-1">
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-[#171717]">
                      4.8
                    </p>
                    <StarIcon className="w-4 h-4 text-yellow-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate?.("profile")}
            className="w-full mt-4 py-2.5 rounded-lg border border-[#0362f2] text-[#0362f2] font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-[#0362f2] hover:text-white transition-colors"
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Quick Actions Banner */}
      <div className="bg-gradient-to-r from-[#0362f2] to-[#0352d2] rounded-xl lg:rounded-2xl p-5 lg:p-6 text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] mb-2">
              Ready to help your patients?
            </h3>
            <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-white/80">
              Review pending requests and manage your appointments efficiently
            </p>
          </div>
          <button
            onClick={() => onNavigate?.("pending")}
            className="px-6 py-3 bg-white text-[#0362f2] rounded-xl font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] hover:bg-gray-100 transition-colors whitespace-nowrap"
          >
            View Requests
          </button>
        </div>
      </div>
    </div>
  );
}
