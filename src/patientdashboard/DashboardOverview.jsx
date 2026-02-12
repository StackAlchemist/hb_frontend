/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
  RefreshCw,
} from "lucide-react";
import patientService from "../services/api/patientService";
import { useAuth } from "../contexts/AuthContext";
import { useDataCache } from "../contexts/DataCacheContext";
import { toast } from "react-toastify";

// Generate a consistent gradient based on name
const getGradientByInitials = (initials) => {
  const gradients = [
    "from-blue-500 to-cyan-400",
    "from-purple-500 to-pink-400",
    "from-green-500 to-emerald-400",
    "from-orange-500 to-amber-400",
    "from-red-500 to-rose-400",
    "from-indigo-500 to-blue-400",
    "from-pink-500 to-purple-400",
    "from-teal-500 to-green-400",
    "from-yellow-500 to-orange-400",
    "from-gray-600 to-gray-400",
  ];

  // Use the sum of char codes to pick a consistent gradient
  const sum = initials
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return gradients[sum % gradients.length];
};

// Get initials from name
const getInitials = (name) => {
  if (!name) return "P";

  const nameParts = name.trim().split(" ");

  if (nameParts.length === 1) {
    // Single name - use first letter
    return nameParts[0].charAt(0).toUpperCase();
  } else {
    // First name initial + Last name initial
    const firstName = nameParts[0].charAt(0).toUpperCase();
    const lastName = nameParts[nameParts.length - 1].charAt(0).toUpperCase();
    return `${firstName}${lastName}`;
  }
};

// Get a consistent color for the text based on gradient
const getTextColorByGradient = (gradient) => {
  if (gradient.includes("blue") || gradient.includes("cyan"))
    return "text-blue-50";
  if (gradient.includes("purple") || gradient.includes("pink"))
    return "text-purple-50";
  if (gradient.includes("green") || gradient.includes("emerald"))
    return "text-green-50";
  if (gradient.includes("orange") || gradient.includes("amber"))
    return "text-orange-50";
  if (gradient.includes("red") || gradient.includes("rose"))
    return "text-red-50";
  if (gradient.includes("indigo")) return "text-indigo-50";
  if (gradient.includes("teal")) return "text-teal-50";
  if (gradient.includes("yellow")) return "text-yellow-50";
  return "text-white";
};

const ImageWithFallback = ({ src, alt, className, name }) => {
  const [error, setError] = useState(false);

  // Get initials from name or alt text
  const displayName = name || alt || "Patient";
  const initials = getInitials(displayName);
  const gradient = getGradientByInitials(initials);
  const textColor = getTextColorByGradient(gradient);

  // If there's an image and no error yet, try to show it
  if (src && !error) {
    return (
      <img
        src={src}
        alt={alt || displayName}
        className={className}
        onError={() => setError(true)}
      />
    );
  }

  // Show initials with gradient background
  return (
    <div
      className={`${className} bg-gradient-to-br ${gradient} flex items-center justify-center`}
    >
      <span className={`font-semibold text-lg ${textColor}`}>{initials}</span>
    </div>
  );
};

// Helper function to format appointment data
const formatAppointmentData = (apt) => {
  if (!apt) return null;

  // Handle different possible data structures from API
  const appointmentDate = apt.appointmentDate || apt.date || apt.scheduledDate;
  const dateObj = appointmentDate ? new Date(appointmentDate) : new Date();

  const formattedDate = dateObj.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  // Extract doctor information - handle nested structures
  let doctorName = "Dr. Unknown";
  let specialty = "General Practice";

  if (apt.doctorId) {
    if (typeof apt.doctorId === "object") {
      doctorName =
        `Dr. ${apt.doctorId.firstName || ""} ${apt.doctorId.lastName || ""}`.trim();
      specialty =
        apt.doctorId.specialty ||
        apt.doctorId.specialization ||
        "General Practice";
    } else {
      doctorName = apt.doctorName || `Dr. ${apt.doctorId}`;
    }
  } else {
    doctorName = apt.doctorName || "Dr. Unknown";
    specialty = apt.specialty || apt.specialization || "General Practice";
  }

  const time =
    apt.appointmentTime || apt.time || apt.scheduledTime || "Time TBD";
  const status = apt.status || apt.appointmentStatus || "scheduled";

  return {
    id: apt._id || apt.id,
    doctorName: doctorName.replace("Dr. Dr.", "Dr."), // Clean up duplicate Dr.
    specialty,
    date: formattedDate,
    rawDate: appointmentDate,
    time,
    status: status.toLowerCase(),
  };
};

export default function DashboardOverview() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { getCachedData, setCachedData, invalidateCache } = useDataCache();

  const [loading, setLoading] = useState({
    appointments: true,
    doctors: true,
    profile: true,
  });
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [doctorsCount, setDoctorsCount] = useState(0);
  const [medicalRecordsCount, setMedicalRecordsCount] = useState(0);
  const [bmiScore, setBmiScore] = useState(null);
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    weight: "N/A",
    bloodGroup: "N/A",
    medications: "No medications",
    height: null,
    biodata: null,
  });

  // Navigation handler
  const handleNavigate = (page, data) => {
    switch (page) {
      case "appointment":
        navigate("/patient-dashboard/appointments");
        break;
      case "find-doctor":
        navigate("/patient-dashboard/find-doctor", { state: data });
        break;
      case "records":
        navigate("/patient-dashboard/records");
        break;
      case "profile":
        navigate("/patient-dashboard/profile");
        break;
      default:
        console.warn("Unknown navigation page:", page);
    }
  };

  const fetchDashboardData = async (forceRefresh = false) => {
    if (!user?.id) {
      console.log("No user ID available");
      return;
    }

    try {
      setLoading({
        appointments: true,
        doctors: true,
        profile: true,
      });

      // Fetch all data in parallel for better performance
      const [appointmentsResult, doctorsResult, biodataResult] =
        await Promise.allSettled([
          fetchAppointments(forceRefresh),
          fetchDoctorsCount(forceRefresh),
          fetchProfileData(forceRefresh),
        ]);

      // Handle appointments result
      if (appointmentsResult.status === "fulfilled") {
        console.log("✅ Appointments fetched successfully");
      } else {
        console.error(
          "❌ Appointments fetch failed:",
          appointmentsResult.reason,
        );
      }

      // Handle doctors result
      if (doctorsResult.status === "fulfilled") {
        console.log("✅ Doctors fetched successfully");
      } else {
        console.error("❌ Doctors fetch failed:", doctorsResult.reason);
      }

      // Handle biodata result
      if (biodataResult.status === "fulfilled") {
        console.log("✅ Biodata fetched successfully");
      } else {
        console.error("❌ Biodata fetch failed:", biodataResult.reason);
      }
    } catch (error) {
      console.error("❌ Error in fetchDashboardData:", error);
      if (error.message?.includes("Network") || error.code === "ECONNABORTED") {
        toast.error("Network error. Please check your connection.");
      }
    }
  };

  const fetchAppointments = async (forceRefresh = false) => {
    if (!user?.id) return;

    try {
      const response = await patientService.getAppointments(user.id, {
        useCache: !forceRefresh,
        getCachedData,
        setCachedData,
      });

      console.log("📅 Appointments API response:", response);

      // Handle different response structures
      let appointments = [];

      if (response.success && Array.isArray(response.appointments)) {
        appointments = response.appointments;
      } else if (Array.isArray(response)) {
        appointments = response;
      } else if (response.data && Array.isArray(response.data)) {
        appointments = response.data;
      }

      // Process appointments
      const now = new Date();
      const upcoming = appointments
        .filter((apt) => {
          const aptDate = new Date(
            apt.appointmentDate || apt.date || apt.scheduledDate,
          );
          return (
            aptDate >= now &&
            apt.status !== "cancelled" &&
            apt.status !== "completed"
          );
        })
        .sort((a, b) => {
          const dateA = new Date(
            a.appointmentDate || a.date || a.scheduledDate,
          );
          const dateB = new Date(
            b.appointmentDate || b.date || b.scheduledDate,
          );
          return dateA - dateB;
        })
        .slice(0, 2);

      setUpcomingAppointments(upcoming);
      setMedicalRecordsCount(appointments.length);

      return response;
    } catch (error) {
      console.error("❌ Error fetching appointments:", error);
      setUpcomingAppointments([]);
      setMedicalRecordsCount(0);
      throw error; // Re-throw for Promise.allSettled
    } finally {
      setLoading((prev) => ({ ...prev, appointments: false }));
    }
  };

  const fetchDoctorsCount = async (forceRefresh = false) => {
    try {
      const response = await patientService.listDoctors({
        useCache: !forceRefresh,
        getCachedData,
        setCachedData,
      });

      console.log("👨‍⚕️ Doctors API response:", response);

      // Handle different response structures
      let doctors = [];

      if (response.success && Array.isArray(response.doctors)) {
        doctors = response.doctors;
      } else if (Array.isArray(response)) {
        doctors = response;
      } else if (response.data && Array.isArray(response.data)) {
        doctors = response.data;
      }

      setDoctorsCount(doctors.length);
      return response;
    } catch (error) {
      console.error("❌ Error fetching doctors:", error);
      setDoctorsCount(0);
      throw error; // Re-throw for Promise.allSettled
    } finally {
      setLoading((prev) => ({ ...prev, doctors: false }));
    }
  };

  const fetchProfileData = async (forceRefresh = false) => {
    if (!user?.id) return;

    try {
      const biodataResponse = await patientService.getBiodata(user.id, {
        useCache: !forceRefresh,
        getCachedData,
        setCachedData,
      });

      console.log("📋 Biodata API response:", biodataResponse);

      let latestBiodata = null;

      // Handle the exact response structure from your backend
      if (biodataResponse) {
        // Case 1: Response is { biodata: Array(6) } - MOST LIKELY
        if (biodataResponse.biodata && Array.isArray(biodataResponse.biodata)) {
          const biodataArray = biodataResponse.biodata;
          if (biodataArray.length > 0) {
            const sortedBiodata = [...biodataArray].sort(
              (a, b) =>
                new Date(b.lastUpdated || 0) - new Date(a.lastUpdated || 0),
            );
            latestBiodata = sortedBiodata[0];
          }
        }
        // Case 2: Response is directly an array
        else if (Array.isArray(biodataResponse) && biodataResponse.length > 0) {
          const sortedBiodata = [...biodataResponse].sort(
            (a, b) =>
              new Date(b.lastUpdated || 0) - new Date(a.lastUpdated || 0),
          );
          latestBiodata = sortedBiodata[0];
        }
        // Case 3: Response is a single biodata object
        else if (
          biodataResponse &&
          typeof biodataResponse === "object" &&
          (biodataResponse.weight !== undefined ||
            biodataResponse.bloodGroup !== undefined)
        ) {
          latestBiodata = biodataResponse;
        }
      }

      // Format medications
      let medicationsText = "No medications";
      if (latestBiodata?.medications) {
        if (Array.isArray(latestBiodata.medications)) {
          if (latestBiodata.medications.length > 0) {
            medicationsText = latestBiodata.medications
              .map((m) => {
                if (typeof m === "object") return m.name || m.medicationName;
                return m;
              })
              .filter(Boolean)
              .join(", ");
          }
        } else if (typeof latestBiodata.medications === "string") {
          medicationsText = latestBiodata.medications;
        }
      }

      // Update profile data
      const newProfileData = {
        name: user?.name || user?.fullName || "User",
        email: user?.email || "",
        weight: latestBiodata?.weight ? `${latestBiodata.weight} kg` : "N/A",
        bloodGroup: latestBiodata?.bloodGroup || "N/A",
        height: latestBiodata?.height || null,
        medications: medicationsText,
        biodata: latestBiodata,
      };

      setProfileData((prev) => ({ ...prev, ...newProfileData }));

      // Calculate BMI
      if (latestBiodata?.weight && latestBiodata?.height) {
        const heightInMeters = latestBiodata.height / 100;
        const bmi = latestBiodata.weight / (heightInMeters * heightInMeters);
        setBmiScore(parseFloat(bmi.toFixed(1)));
      } else {
        setBmiScore(null);
      }

      return biodataResponse;
    } catch (error) {
      console.error("❌ Error fetching biodata:", error);

      // Still show basic user info even if biodata fails
      setProfileData((prev) => ({
        ...prev,
        name: user?.name || user?.fullName || "User",
        email: user?.email || "",
      }));

      throw error; // Re-throw for Promise.allSettled
    } finally {
      setLoading((prev) => ({ ...prev, profile: false }));
    }
  };

  // Calculate stats
  const stats = [
    {
      id: "appointments",
      title: "Upcoming Appointments",
      value: upcomingAppointments.length,
      icon: Calendar,
      color: "from-blue-500 to-blue-600",
      loading: loading.appointments,
    },
    {
      id: "doctors",
      title: "Available Doctors",
      value: doctorsCount,
      icon: Users,
      color: "from-purple-500 to-purple-600",
      loading: loading.doctors,
    },
    {
      id: "records",
      title: "Total Appointments",
      value: medicalRecordsCount,
      icon: FileText,
      color: "from-green-500 to-green-600",
      loading: loading.appointments,
    },
    {
      id: "bmi",
      title: "BMI Score",
      value: bmiScore || "N/A",
      icon: Activity,
      color: "from-orange-500 to-orange-600",
      loading: loading.profile,
    },
  ];

  // Refresh dashboard data
  const refreshDashboard = () => {
    fetchDashboardData(true);
    toast.info("Refreshing dashboard...");
  };

  // Fetch dashboard data on component mount
  useEffect(() => {
    if (user?.id) {
      fetchDashboardData();
    }
  }, [user?.id]); // Only depend on user.id, not the whole user object

  // Get greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-semibold text-[20px] sm:text-[24px] lg:text-[28px] text-[#171717] mb-1">
            {getGreeting()}, {profileData.name?.split(" ")[0] || "Patient"}!
          </h1>
          <p className="text-[13px] sm:text-[14px] text-gray-500">
            Welcome back to your health dashboard. How can we assist you today?
          </p>
        </div>
        <div className="flex items-center gap-3 text-gray-500">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span className="text-[13px] sm:text-[14px]">
              {new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          <button
            onClick={refreshDashboard}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Refresh dashboard"
            disabled={
              loading.appointments || loading.doctors || loading.profile
            }
          >
            <RefreshCw
              className={`w-4 h-4 ${loading.appointments || loading.doctors || loading.profile ? "animate-spin" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`bg-gradient-to-br ${stat.color} rounded-xl lg:rounded-2xl p-4 lg:p-5 text-white`}
          >
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
              <stat.icon className="w-5 h-5 lg:w-6 lg:h-6" />
            </div>
            {stat.loading ? (
              <div className="animate-pulse">
                <div className="h-6 bg-white/30 rounded mb-1"></div>
                <div className="h-4 bg-white/30 rounded w-3/4"></div>
              </div>
            ) : (
              <>
                <p className="font-semibold text-[20px] lg:text-[24px] mb-1">
                  {stat.value}
                </p>
                <p className="text-[12px] lg:text-[13px] text-white/80">
                  {stat.title}
                </p>
              </>
            )}
          </div>
        ))}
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
              onClick={() => handleNavigate("appointment")}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-[#0362f2] flex items-center justify-center transition-colors"
              disabled={loading.appointments}
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          {loading.appointments ? (
            <div className="space-y-2.5">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="bg-[#f8f9fa] rounded-lg p-3 border border-gray-100 animate-pulse"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gray-300"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                      <div className="h-2 bg-gray-300 rounded w-1/3"></div>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : upcomingAppointments.length > 0 ? (
            <div className="space-y-2.5">
              {upcomingAppointments.map((apt) => {
                const formattedApt = formatAppointmentData(apt);
                if (!formattedApt) return null;

                return (
                  <div
                    key={formattedApt.id}
                    className="bg-[#f8f9fa] rounded-lg p-3 border border-gray-100 hover:bg-blue-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      {/* Doctor avatar with initials */}
                      <div className="w-10 h-10 flex-shrink-0">
                        <ImageWithFallback
                          src={null} // No image, always show initials
                          name={formattedApt.doctorName}
                          alt={formattedApt.doctorName}
                          className="w-full h-full rounded-full"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[13px] lg:text-[14px] text-[#171717] truncate">
                          {formattedApt.doctorName}
                        </p>
                        <p className="text-[11px] lg:text-[12px] text-gray-500 truncate">
                          {formattedApt.specialty}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-3.5 h-3.5 text-[#0362f2]" />
                      <span className="text-[11px] lg:text-[12px]">
                        {formattedApt.date} • {formattedApt.time}
                      </span>
                      {formattedApt.status === "pending" && (
                        <span className="ml-auto text-[10px] px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full">
                          Pending
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-blue-50 rounded-lg p-6 text-center">
              <Calendar className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <p className="text-gray-600 text-sm mb-2">
                No upcoming appointments
              </p>
              <button
                onClick={() => handleNavigate("find-doctor")}
                className="text-blue-600 text-sm font-medium hover:underline"
              >
                Book your first appointment →
              </button>
            </div>
          )}

          <button
            onClick={() => handleNavigate("appointment")}
            className="w-full mt-4 py-2.5 rounded-lg border border-[#0362f2] text-[#0362f2] font-medium text-[13px] lg:text-[14px] hover:bg-[#0362f2] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading.appointments}
          >
            {loading.appointments ? "Loading..." : "View All Appointments"}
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
              onClick={() => handleNavigate("find-doctor")}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-[#0362f2] flex items-center justify-center transition-colors"
              disabled={loading.doctors}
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
                <button
                  key={specialty}
                  onClick={() =>
                    handleNavigate("find-doctor", {
                      specialty: specialty.replace(/[^a-zA-Z\s]/g, "").trim(),
                    })
                  }
                  className="px-3 py-1.5 bg-gray-100 rounded-lg font-medium text-[11px] lg:text-[12px] text-gray-600 hover:bg-gray-200 transition-colors"
                >
                  {specialty}
                </button>
              ))}
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-3 border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-[#0362f2]" />
                <p className="font-semibold text-[13px] lg:text-[14px] text-[#171717]">
                  {loading.doctors
                    ? "Loading..."
                    : `${doctorsCount} Doctors Available`}
                </p>
              </div>
              <p className="text-[11px] lg:text-[12px] text-gray-500">
                Browse through our list of qualified healthcare professionals
              </p>
            </div>
          </div>

          <button
            onClick={() => handleNavigate("find-doctor")}
            className="w-full mt-4 py-2.5 rounded-lg border border-purple-600 text-purple-600 font-medium text-[13px] lg:text-[14px] hover:bg-purple-600 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading.doctors}
          >
            {loading.doctors ? "Loading..." : "Browse Doctors"}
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
              onClick={() => handleNavigate("records")}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-[#0362f2] flex items-center justify-center transition-colors"
              disabled={loading.profile}
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          {loading.profile ? (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-gray-100 rounded-lg p-3 animate-pulse">
                  <div className="h-4 bg-gray-300 rounded w-1/2 mb-1"></div>
                  <div className="h-3 bg-gray-300 rounded w-3/4"></div>
                </div>
                <div className="bg-gray-100 rounded-lg p-3 animate-pulse">
                  <div className="h-4 bg-gray-300 rounded w-1/2 mb-1"></div>
                  <div className="h-3 bg-gray-300 rounded w-3/4"></div>
                </div>
              </div>
              <div className="bg-gray-100 rounded-lg p-3 animate-pulse">
                <div className="h-4 bg-gray-300 rounded w-1/3 mb-1"></div>
                <div className="h-3 bg-gray-300 rounded w-2/3"></div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Activity className="w-4 h-4 text-blue-600" />
                    <p className="font-semibold text-[13px] lg:text-[14px] text-[#171717]">
                      {profileData.weight}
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
                      {profileData.bloodGroup}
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
                    Medications
                  </p>
                </div>
                <p className="text-[11px] lg:text-[12px] text-gray-500 line-clamp-2">
                  {profileData.medications}
                </p>
              </div>
            </div>
          )}

          <button
            onClick={() => handleNavigate("records")}
            className="w-full mt-4 py-2.5 rounded-lg border border-green-600 text-green-600 font-medium text-[13px] lg:text-[14px] hover:bg-green-600 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading.profile}
          >
            {loading.profile ? "Loading..." : "View Medical Records"}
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
              onClick={() => handleNavigate("profile")}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 group-hover:bg-[#0362f2] flex items-center justify-center transition-colors"
              disabled={loading.profile}
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Preview Content */}
          {loading.profile ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-gray-300 animate-pulse"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>
              <div className="bg-[#f8f9fa] rounded-lg p-3 border border-gray-100 animate-pulse">
                <div className="h-3 bg-gray-300 rounded mb-2 w-1/2"></div>
                <div className="h-2 bg-gray-300 rounded"></div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                {/* User avatar with initials */}
                <div className="w-16 h-16 flex-shrink-0">
                  <ImageWithFallback
                    src={null} // No image, always show initials
                    name={profileData.name}
                    alt={profileData.name}
                    className="w-full h-full rounded-full"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[14px] lg:text-[15px] text-[#171717] mb-0.5 truncate">
                    {profileData.name}
                  </p>
                  <p className="text-[12px] lg:text-[13px] text-gray-500 truncate">
                    {profileData.email}
                  </p>
                </div>
              </div>

              <div className="bg-[#f8f9fa] rounded-lg p-3 border border-gray-100">
                <p className="font-medium text-[12px] lg:text-[13px] text-gray-600 mb-2">
                  Profile Completeness
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-orange-600 rounded-full transition-all duration-500"
                      style={{
                        width: profileData.biodata ? "85%" : "30%",
                      }}
                    ></div>
                  </div>
                  <span className="font-semibold text-[12px] lg:text-[13px] text-orange-600">
                    {profileData.biodata ? "85%" : "30%"}
                  </span>
                </div>
                {!profileData.biodata && (
                  <p className="text-[10px] text-gray-400 mt-2">
                    Complete your medical profile to get personalized care
                  </p>
                )}
              </div>
            </div>
          )}

          <button
            onClick={() => handleNavigate("profile")}
            className="w-full mt-4 py-2.5 rounded-lg border border-orange-600 text-orange-600 font-medium text-[13px] lg:text-[14px] hover:bg-orange-600 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading.profile}
          >
            {loading.profile ? "Loading..." : "Edit Profile"}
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
            onClick={() => handleNavigate("find-doctor")}
            className="px-6 py-3 bg-white text-[#0362f2] rounded-xl font-semibold text-[14px] lg:text-[15px] hover:bg-gray-100 s whitespace-nowrap shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
            disabled={loading.doctors}
          >
            {loading.doctors ? "Loading..." : "Book Appointment"}
          </button>
        </div>
      </div>

      {/* Loading Overlay for initial load */}
      {loading.appointments && loading.doctors && loading.profile && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">
              Loading your dashboard...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
