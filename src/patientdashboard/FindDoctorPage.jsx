/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { Search, Star, MessageSquare, X, Award, Briefcase } from "lucide-react";
import BookingPanel from "./BookingPanel";
import patientService from "../services/api/patientService";
import { toast } from "react-toastify";
import { useAuth } from "../contexts/AuthContext";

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
  if (!name) return "DR";

  // Remove "Dr." prefix for doctor names to get proper initials
  const cleanName = name.replace(/^Dr\.\s*/i, "");
  const nameParts = cleanName.trim().split(" ");

  if (nameParts.length === 1) {
    // Single name - use first two letters or just first letter
    return nameParts[0].substring(0, 2).toUpperCase();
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

// Doctor Avatar Component - Always shows gradient initials
const DoctorAvatar = ({ name, className = "w-16 h-16" }) => {
  const initials = getInitials(name);
  const gradient = getGradientByInitials(initials);
  const textColor = getTextColorByGradient(gradient);

  return (
    <div
      className={`${className} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0`}
    >
      <span className={`font-semibold text-lg lg:text-xl ${textColor}`}>
        {initials}
      </span>
    </div>
  );
};

export default function FindDoctorPage() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingDoctor, setBookingDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch doctors on component mount
  useEffect(() => {
    fetchDoctors();
  }, []);

  // Filter doctors when search query changes
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredDoctors(doctors);
    } else {
      const filtered = doctors.filter(
        (doctor) =>
          doctor.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doctor.specialization
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()),
      );
      setFilteredDoctors(filtered);
    }
  }, [searchQuery, doctors]);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const response = await patientService.listDoctors();
      // Handle different response structures
      const doctorList = response.doctors || response.data || response || [];
      setDoctors(doctorList);
      setFilteredDoctors(doctorList);

      // Set first doctor as selected if available
      if (doctorList.length > 0) {
        setSelectedDoctor(doctorList[0]);
      }
    } catch (error) {
      console.error("Error fetching doctors:", error);
      toast.error("Failed to load doctors");
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (doctor) => {
    setBookingDoctor(doctor);
    setShowBooking(true);
    // Also set selected doctor to show details panel on desktop
    setSelectedDoctor(doctor);
  };

  const handleBookingComplete = () => {
    setShowBooking(false);
    setBookingDoctor(null);
    toast.success("Appointment request sent! Waiting for doctor's approval.");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading doctors...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Fixed Header - Title and Search */}
      <div className="flex-shrink-0 mb-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <h1 className="font-semibold text-xl sm:text-2xl lg:text-2xl text-gray-900">
            Find Doctor
          </h1>
          <div className="flex items-center gap-2 lg:gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <input
                type="text"
                placeholder="Search Doctor"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-[200px] lg:w-[250px] h-10 lg:h-11 pl-10 pr-4 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>
      </div>

      {/* Content Area - No auto scroll, child panels manage their own overflow */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 lg:gap-6 min-h-0">
        {/* Booking Panel - Mobile Modal / Desktop Sticky */}
        {showBooking && bookingDoctor && (
          <>
            {/* Mobile Overlay */}
            <div
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setShowBooking(false)}
            />

            {/* Panel - Mobile uses fixed positioning, Desktop is part of flow */}
            <div className="fixed inset-x-0 bottom-0 top-auto z-50 overflow-y-auto max-h-[85vh] rounded-t-3xl scrollbar-hide lg:hidden">
              <BookingPanel
                doctorName={bookingDoctor.name}
                doctorId={bookingDoctor.id || bookingDoctor._id}
                onClose={() => setShowBooking(false)}
                onBookingComplete={handleBookingComplete}
              />
            </div>

            {/* Desktop Panel - Rendered directly in flow */}
            <div className="hidden lg:block">
              <BookingPanel
                doctorName={bookingDoctor.name}
                doctorId={bookingDoctor.id || bookingDoctor._id}
                onClose={() => setShowBooking(false)}
                onBookingComplete={handleBookingComplete}
              />
            </div>
          </>
        )}

        {/* Doctor List - Scrollable */}
        <div className="flex-1 min-w-0 overflow-y-auto scrollbar-hide">
          <div className="space-y-4 pb-6">
            {/* No Results */}
            {filteredDoctors.length === 0 && (
              <div className="bg-white rounded-xl lg:rounded-2xl p-12 text-center border border-gray-100">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-400 mb-2">
                  No doctors found
                </h3>
                <p className="text-sm text-gray-400">
                  {searchQuery
                    ? `No doctors match "${searchQuery}"`
                    : "No doctors available at the moment"}
                </p>
              </div>
            )}

            {/* Doctor Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
              {filteredDoctors.map((doctor) => (
                <div
                  key={doctor.id || doctor._id}
                  className={`bg-white rounded-xl lg:rounded-2xl p-4 border-2 transition-all cursor-pointer ${
                    selectedDoctor?.id === doctor.id ||
                    selectedDoctor?._id === doctor._id
                      ? "border-blue-600 shadow-lg"
                      : "border-gray-100 hover:border-gray-200"
                  }`}
                  onClick={() => setSelectedDoctor(doctor)}
                >
                  <div className="flex gap-3 lg:gap-4">
                    {/* Doctor Avatar with Gradient Initials */}
                    <DoctorAvatar
                      name={doctor.name}
                      className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20"
                    />

                    {/* Doctor Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-base lg:text-base text-gray-900 mb-1 truncate">
                        {doctor.name}
                      </h3>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                        <p className="text-xs lg:text-sm text-gray-500 truncate">
                          {doctor.specialization || doctor.specialty}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400 flex-shrink-0" />
                        <p className="font-semibold text-xs lg:text-sm text-gray-900">
                          {doctor.rating || "4.5"}{" "}
                          <span className="text-gray-400 font-normal">
                            ({doctor.reviews || "0"})
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-3 lg:mt-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBookNow(doctor);
                      }}
                      className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg text-sm lg:text-sm font-medium hover:bg-blue-700 transition-colors"
                    >
                      Book Now
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDoctor(doctor);
                      }}
                      className="px-4 py-2.5 rounded-lg border border-gray-200 text-sm lg:text-sm font-medium text-gray-600 hover:border-blue-600 hover:text-blue-600 transition-colors"
                    >
                      Detail
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Doctor Detail - Desktop Only */}
        {selectedDoctor && (
          <>
            {/* Mobile Overlay */}
            <div
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setSelectedDoctor(null)}
            />

            {/* Panel - Mobile Modal */}
            <div className="fixed inset-x-0 bottom-0 top-auto z-50 lg:hidden overflow-y-auto max-h-[85vh] rounded-t-3xl scrollbar-hide">
              <div className="bg-white p-5 border-t border-gray-100">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-['Poppins:SemiBold',sans-serif] text-[18px] text-[#171717]">
                    Detail Doctor
                  </h2>
                  <button
                    onClick={() => setSelectedDoctor(null)}
                    className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                {/* Doctor Avatar with Gradient Initials */}
                <div className="flex justify-center mb-4">
                  <DoctorAvatar
                    name={selectedDoctor.name}
                    className="w-24 h-24"
                  />
                </div>

                {/* Doctor Info */}
                <div className="text-center mb-5">
                  <h3 className="font-['Poppins:SemiBold',sans-serif] text-[17px] text-[#171717] mb-1">
                    {selectedDoctor.name}
                  </h3>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Briefcase className="w-4 h-4 text-[#0362f2]" />
                    <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#0362f2]">
                      {selectedDoctor.specialization ||
                        selectedDoctor.specialty}
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Award className="w-4 h-4 text-gray-400" />
                    <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-gray-500">
                      {selectedDoctor.fee
                        ? `₦${selectedDoctor.fee}`
                        : selectedDoctor.rate || "Fee not specified"}
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-5 bg-gray-50 rounded-xl p-3">
                  <div className="text-center">
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#171717] mb-0.5">
                      {selectedDoctor.experience || "N/A"}
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-gray-500">
                      Experience
                    </p>
                  </div>
                  <div className="text-center border-x border-gray-200">
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#171717] mb-0.5">
                      {selectedDoctor.location || "N/A"}
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-gray-500">
                      Location
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#171717]">
                        {selectedDoctor.rating || "4.5"}
                      </p>
                    </div>
                    <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-gray-500">
                      Rating
                    </p>
                  </div>
                </div>

                {/* About */}
                <div className="mb-4">
                  <h4 className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-[#171717] mb-2">
                    About
                  </h4>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-gray-600 leading-relaxed">
                    {selectedDoctor.description ||
                      selectedDoctor.about ||
                      "No description available."}
                  </p>
                </div>

                {/* Available Days */}
                {selectedDoctor.availableDays &&
                  selectedDoctor.availableDays.length > 0 && (
                    <div className="mb-5">
                      <h4 className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-[#171717] mb-2">
                        Available Days
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedDoctor.availableDays.map((day, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 bg-[#0362f2]/10 text-[#0362f2] rounded-lg font-['Poppins:Medium',sans-serif] text-[12px]"
                          >
                            {day}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Book Button */}
                <button
                  onClick={() => {
                    handleBookNow(selectedDoctor);
                    setSelectedDoctor(null);
                  }}
                  className="w-full bg-[#0362f2] text-white py-3 rounded-xl font-['Poppins:SemiBold',sans-serif] text-[14px] hover:bg-[#0352d2] transition-colors"
                >
                  Book Appointment
                </button>
              </div>
            </div>

            {/* Desktop Panel - Sticky */}
            <div className="hidden lg:block lg:w-[380px] xl:w-[420px] flex-shrink-0 lg:sticky lg:top-0 lg:self-start overflow-y-auto scrollbar-hide max-h-screen">
              <div className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-100">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#171717]">
                    Detail Doctor
                  </h2>
                  <button
                    onClick={() => setSelectedDoctor(null)}
                    className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                {/* Doctor Avatar with Gradient Initials */}
                <div className="flex justify-center mb-4">
                  <DoctorAvatar
                    name={selectedDoctor.name}
                    className="w-28 h-28 lg:w-32 lg:h-32"
                  />
                </div>

                {/* Doctor Info */}
                <div className="text-center mb-6">
                  <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#171717] mb-1">
                    {selectedDoctor.name}
                  </h3>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Briefcase className="w-4 h-4 text-[#0362f2]" />
                    <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-[#0362f2]">
                      {selectedDoctor.specialization ||
                        selectedDoctor.specialty}
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Award className="w-4 h-4 text-gray-400" />
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-gray-600">
                      {selectedDoctor.fee
                        ? `₦${selectedDoctor.fee}`
                        : selectedDoctor.rate || "Fee not specified"}
                    </p>
                  </div>
                </div>

                {/* Experience Section */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-[#0362f2]/10 flex items-center justify-center">
                      <Award className="w-4 h-4 text-[#0362f2]" />
                    </div>
                    <h4 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717]">
                      Experience
                    </h4>
                  </div>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-600 leading-relaxed">
                    {selectedDoctor.experience || "Experience not specified"}
                  </p>
                </div>

                {/* Hospital Info */}
                {selectedDoctor.hospital && (
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-full bg-[#0362f2]/10 flex items-center justify-center">
                        <Briefcase className="w-4 h-4 text-[#0362f2]" />
                      </div>
                      <h4 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717]">
                        Hospital
                      </h4>
                    </div>
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-gray-700 mb-1">
                      {selectedDoctor.hospital.name}
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                      {selectedDoctor.hospital.address}
                    </p>
                  </div>
                )}

                {/* Available Days */}
                {selectedDoctor.availableDays &&
                  selectedDoctor.availableDays.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717] mb-3">
                        Available Days
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedDoctor.availableDays.map((day, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 bg-[#0362f2]/10 text-[#0362f2] rounded-lg font-['Poppins:Medium',sans-serif] text-[12px]"
                          >
                            {day}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleBookNow(selectedDoctor)}
                    className="flex-1 bg-[#0362f2] text-white py-2.5 lg:py-3 rounded-xl font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] hover:bg-[#0352d2] transition-colors"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
