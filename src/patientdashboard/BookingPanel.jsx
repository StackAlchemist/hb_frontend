/* eslint-disable no-unused-vars */
import { X, ChevronLeft, ChevronRight, Paperclip, Send } from "lucide-react";
import { useState } from "react";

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
  onClose = () => {},
}) {
  const [currentMonth, setCurrentMonth] = useState(5); // June (0-indexed)
  const [currentYear, setCurrentYear] = useState(2025);
  const [selectedDate, setSelectedDate] = useState(4);
  const [selectedTime, setSelectedTime] = useState("");
  const [concerns, setConcerns] = useState({
    main: "Red, itchy skin for a week, Worse after sun",
    burning: true,
    sensitivity: true,
  });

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
    <div className="w-full bg-white rounded-t-3xl lg:rounded-2xl border-t lg:border border-gray-100 p-5 lg:p-6 flex-shrink-0 h-fit lg:w-[340px] xl:w-[380px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-5 lg:mb-6">
        <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#171717]">
          Booking Appointment
        </h3>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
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
          {calendarDays.map((day, index) => (
            <button
              key={index}
              onClick={() => day && setSelectedDate(day)}
              disabled={!day}
              className={`aspect-square rounded-lg font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] transition-all ${
                day === selectedDate
                  ? "bg-[#0362f2] text-white"
                  : day
                    ? "text-gray-700 hover:bg-gray-100"
                    : "text-transparent cursor-default"
              }`}
            >
              {day || ""}
            </button>
          ))}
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
          Patient Concerns
        </h4>

        <div className="bg-gray-50 rounded-xl p-3 mb-3">
          <textarea
            value={concerns.main}
            onChange={(e) => setConcerns({ ...concerns, main: e.target.value })}
            className="w-full bg-transparent font-['Poppins:Regular',sans-serif] text-[13px] text-gray-700 resize-none focus:outline-none"
            rows={3}
            placeholder="Describe your concerns..."
          />
        </div>

        {/* Checkboxes */}
        <div className="space-y-2.5 mb-3">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={concerns.burning}
              onChange={(e) =>
                setConcerns({ ...concerns, burning: e.target.checked })
              }
              className="w-4 h-4 rounded border-gray-300 text-[#0362f2] focus:ring-[#0362f2]"
            />
            <span className="font-['Poppins:Regular',sans-serif] text-[13px] text-gray-700">
              Mild burning
            </span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={concerns.sensitivity}
              onChange={(e) =>
                setConcerns({ ...concerns, sensitivity: e.target.checked })
              }
              className="w-4 h-4 rounded border-gray-300 text-[#0362f2] focus:ring-[#0362f2]"
            />
            <span className="font-['Poppins:Regular',sans-serif] text-[13px] text-gray-700">
              Skin sensitivity
            </span>
          </label>
        </div>

        {/* Attachments */}
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center hover:border-[#0362f2] transition-colors">
            <Paperclip className="w-4 h-4 text-gray-400" />
          </button>
          {/* <div className="w-11 h-11 rounded-lg bg-gray-100 overflow-hidden">
            <img src={imgBooking} alt="Attachment" className="w-full h-full object-cover" />
          </div> */}
          <button className="ml-auto w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors">
            <Send className="w-4 h-4 text-[#0362f2]" />
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <button className="w-full bg-[#0362f2] text-white py-3 lg:py-3.5 rounded-xl font-['Poppins:SemiBold',sans-serif] text-[14px] lg:text-[15px] hover:bg-[#0352d2] transition-colors">
        Confirm Booking
      </button>
    </div>
  );
}
