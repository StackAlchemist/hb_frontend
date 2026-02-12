import { X, ChevronLeft, ChevronRight, Paperclip, Send } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useDataCache } from "../contexts/DataCacheContext";
import patientService from "../services/api/patientService";
import { toast } from "react-toastify";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const timeSlots = [
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:30 PM",
  "01:30 PM",
  "02:30 PM",
  "03:30 PM",
  "04:30 PM",
  "05:30 PM",
];

export default function BookingPanel({
  doctorName = "Dr. Sarah Johnson",
  doctorId,
  onClose = () => {},
  onBookingComplete = () => {},
}) {
  const { user } = useAuth();
  const { invalidateCache } = useDataCache();
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  const [selectedTime, setSelectedTime] = useState("");
  const [complaint, setComplaint] = useState("");
  const [isBooking, setIsBooking] = useState(false);

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const days = [];

    // Add empty slots for days before the first day of month
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleBookAppointment = async () => {
    // Validation
    if (!selectedTime) {
      toast.error("Please select a time slot");
      return;
    }

    if (!complaint.trim()) {
      toast.error("Please describe your concerns");
      return;
    }

    if (!user?.id) {
      toast.error("Please login to book an appointment");
      return;
    }

    if (!doctorId) {
      toast.error("Doctor information is missing");
      return;
    }

    setIsBooking(true);

    try {
      // Format the date as YYYY-MM-DD
      const appointmentDate = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(selectedDate).padStart(2, "0")}`;

      // Convert time from "HH:MM AM/PM" to "HH:MM" (24-hour format)
      const time24 = convertTo24Hour(selectedTime);

      const appointmentData = {
        doctorId: doctorId,
        userId: user.id,
        complaint: complaint.trim(),
        appointmentDate: appointmentDate,
        appointmentTime: time24,
      };

      await patientService.bookAppointment(appointmentData, {
        invalidateCache,
      });

      toast.success("Appointment request sent successfully!");

      // Call completion callback
      onBookingComplete();

      // Close panel
      onClose();
    } catch (error) {
      console.error("Error booking appointment:", error);
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Failed to book appointment";
      toast.error(errorMsg);
    } finally {
      setIsBooking(false);
    }
  };

  // Helper function to convert 12-hour time to 24-hour format
  const convertTo24Hour = (time12h) => {
    const [time, modifier] = time12h.split(" ");
    let [hours, minutes] = time.split(":");

    if (hours === "12") {
      hours = "00";
    }

    if (modifier === "PM") {
      hours = parseInt(hours, 10) + 12;
    }

    return `${String(hours).padStart(2, "0")}:${minutes}`;
  };

  const calendarDays = generateCalendarDays();
  const selectedDateName = new Date(
    currentYear,
    currentMonth,
    selectedDate,
  ).toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="w-full bg-white rounded-t-3xl lg:rounded-2xl border-t lg:border border-gray-100 p-5 lg:p-6 flex-shrink-0 h-fit lg:w-[340px] xl:w-[380px] lg:sticky lg:top-0 lg:max-h-screen lg:overflow-y-auto lg:scrollbar-hide">
      {/* Header */}
      <div className="flex items-center justify-between mb-5 lg:mb-6">
        <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#171717]">
          Book Appointment
        </h3>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Doctor Name */}
      <div className="mb-4 pb-4 border-b border-gray-100">
        <p className="text-sm text-gray-500 mb-1">Booking with</p>
        <p className="font-semibold text-base text-gray-900">{doctorName}</p>
      </div>

      {/* Calendar */}
      <div className="mb-5 lg:mb-6">
        {/* Month/Year Selector */}
        <div className="flex items-center justify-between mb-4">
          <span className="font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] text-[#171717]">
            {months[currentMonth]} {currentYear}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevMonth}
              className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={handleNextMonth}
              className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Days of Week */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {daysOfWeek.map((day) => (
            <div
              key={day}
              className="text-center font-['Poppins:Medium',sans-serif] text-[11px] lg:text-[12px] text-gray-500"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {calendarDays.map((day, index) => {
            const isPast =
              day &&
              (currentYear < new Date().getFullYear() ||
                (currentYear === new Date().getFullYear() &&
                  currentMonth < new Date().getMonth()) ||
                (currentYear === new Date().getFullYear() &&
                  currentMonth === new Date().getMonth() &&
                  day < new Date().getDate()));

            return (
              <button
                key={index}
                onClick={() => day && !isPast && setSelectedDate(day)}
                disabled={!day || isPast}
                className={`aspect-square rounded-lg font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] transition-all ${
                  day === selectedDate
                    ? "bg-[#0362f2] text-white"
                    : day && !isPast
                      ? "text-gray-700 hover:bg-gray-100"
                      : isPast
                        ? "text-gray-300 cursor-not-allowed"
                        : "text-transparent cursor-default"
                }`}
              >
                {day || ""}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Date Display */}
      <div className="mb-4">
        <p className="font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] text-[#171717]">
          {selectedDateName}
        </p>
      </div>

      {/* Time Slots */}
      <div className="mb-5 lg:mb-6">
        <h4 className="font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] text-[#171717] mb-3">
          Available Times
        </h4>
        <div className="grid grid-cols-2 gap-2 max-h-[200px] overflow-y-auto scrollbar-hide">
          {timeSlots.map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`py-2.5 px-3 rounded-lg font-['Poppins:Medium',sans-serif] text-[12px] lg:text-[13px] transition-all ${
                selectedTime === time
                  ? "bg-[#0362f2] text-white"
                  : "bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Patient Concerns */}
      <div className="mb-5">
        <h4 className="font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] text-[#171717] mb-3">
          Describe Your Concerns
        </h4>

        <div className="bg-gray-50 rounded-xl p-3 mb-3">
          <textarea
            value={complaint}
            onChange={(e) => setComplaint(e.target.value)}
            className="w-full bg-transparent font-['Poppins:Regular',sans-serif] text-[13px] text-gray-700 resize-none focus:outline-none"
            rows={3}
            placeholder="Describe your symptoms or reason for visit..."
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleBookAppointment}
        disabled={isBooking || !selectedTime || !complaint.trim()}
        className="w-full bg-[#0362f2] text-white py-3 lg:py-3.5 rounded-xl font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] hover:bg-[#0352d2] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isBooking ? (
          <span className="flex items-center justify-center gap-2">
            <span className="loader"></span>
            Booking...
          </span>
        ) : (
          "Confirm Booking"
        )}
      </button>

      {/* Info Note */}
      <p className="text-xs text-gray-500 text-center mt-3">
        Your appointment request will be sent to the doctor for approval
      </p>
    </div>
  );
}
