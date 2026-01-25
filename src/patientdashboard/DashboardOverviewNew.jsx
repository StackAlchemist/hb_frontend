import React, { useState } from "react";
import {
  Calendar,
  Clock,
  Heart,
  Star,
  Award,
  Users,
  Eye,
  MessageCircle,
  X,
  ChevronDown,
  ChevronUp,
  Search,
  FileText,
  User,
  Activity,
  ArrowRight,
  Droplet,
  Pill,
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

const upcomingAppointments = [
  {
    id: "1",
    doctorName: "Dr. Alexandra Boje",
    specialty: "Orthopedic",
    date: "January 28, 2026",
    time: "9:00 AM - 10:00 AM",
  },
  {
    id: "2",
    doctorName: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    date: "January 30, 2026",
    time: "2:00 PM - 3:00 PM",
  },
];

export default function DashboardOverview({ onNavigate }) {
  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-semibold text-[20px] sm:text-[24px] lg:text-[28px] text-[#171717] mb-1">
            Welcome, Audrey!
          </h1>
          <p className="text-[13px] sm:text-[14px] text-gray-500">
            Hello there! Welcome to our medical app. How can we assist you
            today?
          </p>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <Calendar className="w-4 h-4" />
          <span className="text-[13px] sm:text-[14px]">January 25, 2026</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <Calendar className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-semibold text-[20px] lg:text-[24px] mb-1">
            {upcomingAppointments.length}
          </p>
          <p className="text-[12px] lg:text-[13px] text-white/80">
            Upcoming Appointments
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <Users className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-semibold text-[20px] lg:text-[24px] mb-1">8</p>
          <p className="text-[12px] lg:text-[13px] text-white/80">
            Available Doctors
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <FileText className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-semibold text-[20px] lg:text-[24px] mb-1">5</p>
          <p className="text-[12px] lg:text-[13px] text-white/80">
            Medical Records
          </p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <Activity className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <p className="font-semibold text-[20px] lg:text-[24px] mb-1">23.1</p>
          <p className="text-[12px] lg:text-[13px] text-white/80">BMI Score</p>
        </div>
      </div>

      {/* Main Action Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
        {/* Appointments Card */}
        <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100 hover:border-[#0362f2] hover:shadow-lg transition-all group">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-blue-100 flex items-center justify-center">
                <Calendar className="w-6 h-6 lg:w-7 lg:h-7 text-[#0362f2]" />
              </div>
              <div>
                <h3 className="font-semibold text-[16px] lg:text-[18px] text-[#171717] mb-1">
                  My Appointments
                </h3>
                <p className="text-[12px] lg:text-[13px] text-gray-500">
                  View and manage appointments
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate?.("appointment")}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-[#0362f2] flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          <div className="space-y-2.5">
            {upcomingAppointments.slice(0, 2).map((apt) => (
              <div
                key={apt.id}
                className="bg-[#f8f9fa] rounded-lg p-3 border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop"
                      alt={apt.doctorName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[13px] lg:text-[14px] text-[#171717] truncate">
                      {apt.doctorName}
                    </p>
                    <p className="text-[11px] lg:text-[12px] text-gray-500">
                      {apt.specialty}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-3.5 h-3.5 text-[#0362f2]" />
                  <span className="text-[11px] lg:text-[12px]">
                    {apt.date} • {apt.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigate?.("appointment")}
            className="w-full mt-4 py-2.5 rounded-lg border border-[#0362f2] text-[#0362f2] font-medium text-[13px] lg:text-[14px] hover:bg-[#0362f2] hover:text-white transition-colors"
          >
            View All Appointments
          </button>
        </div>

        {/* Find Doctor Card */}
        <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100 hover:border-[#0362f2] hover:shadow-lg transition-all group">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-purple-100 flex items-center justify-center">
                <Search className="w-6 h-6 lg:w-7 lg:h-7 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-[16px] lg:text-[18px] text-[#171717] mb-1">
                  Find a Doctor
                </h3>
                <p className="text-[12px] lg:text-[13px] text-gray-500">
                  Search and book doctors
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate?.("find-doctor")}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-[#0362f2] flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {[
                "🏥 All",
                "👨‍⚕️ GP",
                "❤️ Cardiology",
                "🦴 Orthopedic",
                "🧬 Oncology",
                "🦷 Dentist",
              ].map((specialty) => (
                <div
                  key={specialty}
                  className="px-3 py-1.5 bg-gray-100 rounded-lg font-medium text-[11px] lg:text-[12px] text-gray-600"
                >
                  {specialty}
                </div>
              ))}
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-3 border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-[#0362f2]" />
                <p className="font-semibold text-[13px] lg:text-[14px] text-[#171717]">
                  8 Doctors Available
                </p>
              </div>
              <p className="text-[11px] lg:text-[12px] text-gray-500">
                Browse through our list of qualified healthcare professionals
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate?.("find-doctor")}
            className="w-full mt-4 py-2.5 rounded-lg border border-purple-600 text-purple-600 font-medium text-[13px] lg:text-[14px] hover:bg-purple-600 hover:text-white transition-colors"
          >
            Browse Doctors
          </button>
        </div>

        {/* Medical Records Card */}
        <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100 hover:border-[#0362f2] hover:shadow-lg transition-all group">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-green-100 flex items-center justify-center">
                <FileText className="w-6 h-6 lg:w-7 lg:h-7 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-[16px] lg:text-[18px] text-[#171717] mb-1">
                  Medical Records
                </h3>
                <p className="text-[12px] lg:text-[13px] text-gray-500">
                  View your health information
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate?.("records")}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-[#0362f2] flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                <div className="flex items-center gap-2 mb-1">
                  <Activity className="w-4 h-4 text-blue-600" />
                  <p className="font-semibold text-[13px] lg:text-[14px] text-[#171717]">
                    70.5 kg
                  </p>
                </div>
                <p className="text-[10px] lg:text-[11px] text-gray-500">
                  Weight
                </p>
              </div>
              <div className="bg-red-50 rounded-lg p-3 border border-red-100">
                <div className="flex items-center gap-2 mb-1">
                  <Droplet className="w-4 h-4 text-red-600" />
                  <p className="font-semibold text-[13px] lg:text-[14px] text-[#171717]">
                    O+
                  </p>
                </div>
                <p className="text-[10px] lg:text-[11px] text-gray-500">
                  Blood Group
                </p>
              </div>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-3 border border-gray-100">
              <div className="flex items-center gap-2 mb-1">
                <Pill className="w-4 h-4 text-[#0362f2]" />
                <p className="font-semibold text-[13px] lg:text-[14px] text-[#171717]">
                  2 Active Medications
                </p>
              </div>
              <p className="text-[11px] lg:text-[12px] text-gray-500">
                Paracetamol, Vitamin D3
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate?.("records")}
            className="w-full mt-4 py-2.5 rounded-lg border border-green-600 text-green-600 font-medium text-[13px] lg:text-[14px] hover:bg-green-600 hover:text-white transition-colors"
          >
            View Medical Records
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100 hover:border-[#0362f2] hover:shadow-lg transition-all group">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-orange-100 flex items-center justify-center">
                <User className="w-6 h-6 lg:w-7 lg:h-7 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-[16px] lg:text-[18px] text-[#171717] mb-1">
                  My Profile
                </h3>
                <p className="text-[12px] lg:text-[13px] text-gray-500">
                  Manage your information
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
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
                  alt="Audrey Smith"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-[14px] lg:text-[15px] text-[#171717] mb-0.5">
                  Audrey Smith
                </p>
                <p className="text-[12px] lg:text-[13px] text-gray-500">
                  audrey.smith@example.com
                </p>
              </div>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-3 border border-gray-100">
              <p className="font-medium text-[12px] lg:text-[13px] text-gray-600 mb-1">
                Profile Completeness
              </p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-orange-600 rounded-full"
                    style={{ width: "85%" }}
                  ></div>
                </div>
                <span className="font-semibold text-[12px] lg:text-[13px] text-orange-600">
                  85%
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate?.("profile")}
            className="w-full mt-4 py-2.5 rounded-lg border border-orange-600 text-orange-600 font-medium text-[13px] lg:text-[14px] hover:bg-orange-600 hover:text-white transition-colors"
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-[#0362f2] to-[#0352d2] rounded-xl lg:rounded-2xl p-5 lg:p-6 text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-[18px] lg:text-[20px] mb-2">
              Need Medical Assistance?
            </h3>
            <p className="text-[13px] lg:text-[14px] text-white/80">
              Book an appointment with our qualified doctors today
            </p>
          </div>
          <button
            onClick={() => onNavigate?.("find-doctor")}
            className="px-6 py-3 bg-white text-[#0362f2] rounded-xl font-semibold text-[14px] lg:text-[15px] hover:bg-gray-100 transition-colors whitespace-nowrap"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
}
