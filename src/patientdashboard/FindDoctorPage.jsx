import { useState } from "react";
import { Search, Star, MessageSquare, X, Award, Briefcase } from "lucide-react";
import BookingPanel from "./BookingPanel";

function ImageWithFallback({ src, alt, className }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`${className} bg-gray-200 flex items-center justify-center`}
      >
        <span className="text-gray-400 text-xl font-semibold">
          {alt.charAt(0).toUpperCase()}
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
}

const mockDoctors = [
  {
    id: "1",
    name: "Dr. Ralph Edwards",
    specialty: "Dermatologist",
    specialtyId: "dermatologist",
    rate: "$20/hour",
    isFavorite: false,
    experience: "8 years",
    totalPatients: "5432",
    reviews: "3.2K",
    rating: 4.5,
    about:
      "Dr. Edwards is a highly skilled dermatologist specializing in skin care and cosmetic procedures.",
    experienceDescription:
      "Dr. Edwards is an expert in Dermatology, treating a wide range of conditions from eczema and acne to advanced skin cancer treatments.",
    specialities: [
      "Cosmetic Dermatology",
      "Skin Allergy Treatment",
      "Acne & Scarring Care",
    ],
    reviewsList: [
      {
        id: "1",
        author: "Sarah Johnson",
        rating: 5,
        text: "Dr. Edwards was caring, and I was impressed quickly listens to my discomfort quickly.",
        date: "2 days ago",
      },
    ],
  },
  {
    id: "2",
    name: "Dr. Ronald Richards",
    specialty: "Neurologist",
    specialtyId: "neurologist",
    rate: "$20/hour",
    isFavorite: false,
    experience: "12 years",
    totalPatients: "9845",
    reviews: "6.09K",
    rating: 4.8,
    about:
      "Dr. Richards is a renowned neurologist with expertise in treating neurological disorders.",
    experienceDescription:
      "Dr. Richards specializes in Neurology with extensive experience in brain health and neurological conditions.",
    specialities: [
      "Brain Disorders",
      "Epilepsy Treatment",
      "Migraine Management",
    ],
    reviewsList: [
      {
        id: "1",
        author: "Michael Brown",
        rating: 5,
        text: "Excellent doctor with great expertise. Highly recommended!",
        date: "1 week ago",
      },
    ],
  },
  {
    id: "3",
    name: "Dr. Albert Boje",
    specialty: "Dentist",
    specialtyId: "dentist",
    rate: "$20/hour",
    isFavorite: false,
    experience: "7 years",
    totalPatients: "7234",
    reviews: "4.5K",
    rating: 4.7,
    about:
      "Dr. Boje provides comprehensive dental care with a gentle approach.",
    experienceDescription:
      "Dr. Boje is skilled in all aspects of dentistry, from routine cleanings to complex procedures.",
    specialities: [
      "General Dentistry",
      "Cosmetic Dentistry",
      "Root Canal Treatment",
    ],
    reviewsList: [
      {
        id: "1",
        author: "Emily Davis",
        rating: 4,
        text: "Very professional and made me feel comfortable during the procedure.",
        date: "3 days ago",
      },
    ],
  },
  {
    id: "4",
    name: "Dr. Floyd Miles",
    specialty: "Neurologist",
    specialtyId: "neurologist",
    rate: "$20/hour",
    isFavorite: false,
    experience: "10 years",
    totalPatients: "8900",
    reviews: "5.1K",
    rating: 4.6,
    about: "Dr. Miles specializes in treating complex neurological conditions.",
    experienceDescription:
      "Dr. Miles brings a decade of experience in neurology with focus on patient-centered care.",
    specialities: [
      "Stroke Treatment",
      "Parkinson's Disease",
      "Memory Disorders",
    ],
    reviewsList: [
      {
        id: "1",
        author: "John Smith",
        rating: 5,
        text: "Dr. Miles is thorough and takes time to explain everything clearly.",
        date: "5 days ago",
      },
    ],
  },
  {
    id: "5",
    name: "Dr. Leslie Alexander",
    specialty: "Psychiatrist",
    specialtyId: "psychiatrist",
    rate: "$20/hour",
    isFavorite: false,
    experience: "9 years",
    totalPatients: "6789",
    reviews: "4.2K",
    rating: 4.8,
    about: "Dr. Alexander provides compassionate mental health care.",
    experienceDescription:
      "Dr. Alexander specializes in Psychiatry with focus on anxiety and depression treatment.",
    specialities: [
      "Depression Treatment",
      "Anxiety Disorders",
      "Cognitive Therapy",
    ],
    reviewsList: [
      {
        id: "1",
        author: "Lisa Anderson",
        rating: 5,
        text: "Very understanding and helpful. Made a real difference in my life.",
        date: "1 week ago",
      },
    ],
  },
  {
    id: "6",
    name: "Prof. Brooklyn Cream",
    specialty: "Psychiatrist",
    specialtyId: "psychiatrist",
    rate: "$30/hour",
    isFavorite: false,
    experience: "15 years",
    totalPatients: "12456",
    reviews: "8.3K",
    rating: 5.0,
    about:
      "Prof. Cream is a leading psychiatrist with extensive research background.",
    experienceDescription:
      "Prof. Cream is an expert in mental health with published research in behavioral therapy.",
    specialities: ["Behavioral Therapy", "PTSD Treatment", "Family Counseling"],
    reviewsList: [
      {
        id: "1",
        author: "David Wilson",
        rating: 5,
        text: "Outstanding professional. Her approach is both scientific and compassionate.",
        date: "2 weeks ago",
      },
    ],
  },
  {
    id: "7",
    name: "Dr. Courtney Henry",
    specialty: "Cardiologist",
    specialtyId: "cardiologist",
    rate: "$25/hour",
    isFavorite: false,
    experience: "11 years",
    totalPatients: "9234",
    reviews: "5.8K",
    rating: 4.7,
    about: "Dr. Henry specializes in preventive cardiology and heart health.",
    experienceDescription:
      "Dr. Henry is an expert in Cardiology with focus on heart disease prevention.",
    specialities: [
      "Preventive Cardiology",
      "Heart Disease Treatment",
      "Hypertension Management",
    ],
    reviewsList: [
      {
        id: "1",
        author: "Robert Taylor",
        rating: 5,
        text: "Dr. Henry saved my life. Excellent care and follow-up.",
        date: "4 days ago",
      },
    ],
  },
  {
    id: "8",
    name: "Prof. Eleanor Pena",
    specialty: "Psychiatrist",
    specialtyId: "psychiatrist",
    rate: "$32/hour",
    isFavorite: false,
    experience: "13 years",
    totalPatients: "10567",
    reviews: "6.7K",
    rating: 4.9,
    about: "Prof. Pena is renowned for her work in adolescent psychiatry.",
    experienceDescription:
      "Prof. Pena specializes in adolescent and adult mental health with holistic approach.",
    specialities: [
      "Adolescent Psychiatry",
      "Mood Disorders",
      "Substance Abuse Treatment",
    ],
    reviewsList: [
      {
        id: "1",
        author: "Jennifer Martinez",
        rating: 5,
        text: "Prof. Pena is amazing. She helped my daughter tremendously.",
        date: "1 week ago",
      },
    ],
  },
  {
    id: "9",
    name: "Dr. Chleko Chute",
    specialty: "Dermatologist",
    specialtyId: "dermatologist",
    rate: "$22/hour",
    isFavorite: false,
    experience: "6 years",
    totalPatients: "4567",
    reviews: "2.9K",
    rating: 4.6,
    about: "Dr. Chute focuses on dermatological treatments and skin health.",
    experienceDescription:
      "Dr. Chute provides comprehensive skin care with modern treatment approaches.",
    specialities: [
      "Medical Dermatology",
      "Skin Cancer Screening",
      "Anti-Aging Treatments",
    ],
    reviewsList: [
      {
        id: "1",
        author: "Amanda White",
        rating: 4,
        text: "Very knowledgeable and professional. Great results!",
        date: "6 days ago",
      },
    ],
  },
  {
    id: "10",
    name: "Dr. Tyra Dhillon",
    specialty: "Dentist",
    specialtyId: "dentist",
    rate: "$18/hour",
    isFavorite: false,
    experience: "5 years",
    totalPatients: "3456",
    reviews: "2.1K",
    rating: 4.5,
    about: "Dr. Dhillon offers gentle dental care for all ages.",
    experienceDescription:
      "Dr. Dhillon is committed to providing pain-free dental experiences.",
    specialities: ["Family Dentistry", "Teeth Whitening", "Dental Implants"],
    reviewsList: [
      {
        id: "1",
        author: "Chris Johnson",
        rating: 5,
        text: "Best dentist I've ever had. No pain at all!",
        date: "3 days ago",
      },
    ],
  },
];

export default function FindDoctorPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(mockDoctors[0]);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingDoctor, setBookingDoctor] = useState(null);

  const filteredDoctors = mockDoctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleBookNow = (doctor) => {
    setBookingDoctor(doctor);
    setShowBooking(true);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 h-auto lg:h-[calc(100vh-120px)]">
      {/* Booking Panel - Mobile Modal / Desktop Left Side */}
      {showBooking && bookingDoctor && (
        <>
          {/* Mobile Overlay */}
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setShowBooking(false)}
          />

          {/* Panel */}
          <div className="fixed inset-x-0 bottom-0 top-auto z-50 lg:static lg:inset-auto lg:sticky lg:top-6 lg:self-start lg:z-auto overflow-y-auto max-h-[85vh] lg:max-h-none rounded-t-3xl lg:rounded-2xl">
            <BookingPanel
              doctorName={bookingDoctor.name}
              onClose={() => setShowBooking(false)}
            />
          </div>
        </>
      )}

      {/* Doctor List */}
      <div className="flex-1 space-y-4 overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <h1 className="font-semibold text-xl sm:text-2xl lg:text-2xl text-gray-900">
            Doctor List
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
            <button className="h-10 lg:h-11 px-4 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:border-blue-600 hover:text-blue-600 transition-colors whitespace-nowrap">
              Filter
            </button>
          </div>
        </div>

        {/* Doctor Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 pb-6">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className={`bg-white rounded-xl lg:rounded-2xl p-4 border-2 transition-all cursor-pointer ${
                selectedDoctor?.id === doctor.id
                  ? "border-blue-600 shadow-lg"
                  : "border-gray-100 hover:border-gray-200"
              }`}
              onClick={() => setSelectedDoctor(doctor)}
            >
              <div className="flex gap-3 lg:gap-4">
                {/* Doctor Image */}
                <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop"
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Doctor Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base lg:text-base text-gray-900 mb-1 truncate">
                    {doctor.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-1">
                    <Briefcase className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <p className="text-xs lg:text-sm text-gray-500 truncate">
                      {doctor.specialty}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400 flex-shrink-0" />
                    <p className="font-semibold text-xs lg:text-sm text-gray-900">
                      {doctor.rating}{" "}
                      <span className="text-gray-400 font-normal">
                        ({doctor.reviews})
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
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:border-blue-600 transition-colors flex-shrink-0"
                >
                  <MessageSquare className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          ))}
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
          <div className="fixed inset-x-0 bottom-0 top-auto z-50 lg:hidden overflow-y-auto max-h-[85vh] rounded-t-3xl">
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

              {/* Doctor Image */}
              <div className="w-24 h-24 rounded-2xl bg-gray-100 overflow-hidden mx-auto mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop"
                  alt={selectedDoctor.name}
                  className="w-full h-full object-cover"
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
                    {selectedDoctor.specialty}
                  </p>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Award className="w-4 h-4 text-gray-400" />
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-gray-500">
                    {selectedDoctor.rate}
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-5 bg-gray-50 rounded-xl p-3">
                <div className="text-center">
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#171717] mb-0.5">
                    {selectedDoctor.experience}
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-gray-500">
                    Experience
                  </p>
                </div>
                <div className="text-center border-x border-gray-200">
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#171717] mb-0.5">
                    {selectedDoctor.totalPatients}
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-gray-500">
                    Patients
                  </p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-0.5">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#171717]">
                      {selectedDoctor.rating}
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
                  {selectedDoctor.about}
                </p>
              </div>

              {/* Specialities */}
              <div className="mb-5">
                <h4 className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-[#171717] mb-2">
                  Specialities
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDoctor.specialities.map((spec, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-[#0362f2]/10 text-[#0362f2] rounded-lg font-['Poppins:Medium',sans-serif] text-[12px]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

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

          {/* Desktop Panel */}
          <div className="hidden lg:block lg:w-[380px] xl:w-[420px] flex-shrink-0 sticky top-6 self-start overflow-y-auto max-h-[calc(100vh-120px)]">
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

              {/* Doctor Image */}
              <div className="w-28 h-28 lg:w-32 lg:h-32 rounded-2xl bg-gray-100 overflow-hidden mx-auto mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop"
                  alt={selectedDoctor.name}
                  className="w-full h-full object-cover"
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
                    {selectedDoctor.specialty}
                  </p>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Award className="w-4 h-4 text-gray-400" />
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-gray-600">
                    {selectedDoctor.rate}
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
                  {selectedDoctor.experienceDescription}
                </p>
              </div>

              {/* Speciality Section */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-[#0362f2]/10 flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-[#0362f2]" />
                  </div>
                  <h4 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717]">
                    Speciality
                  </h4>
                </div>
                <ul className="space-y-2">
                  {selectedDoctor.specialities.map((speciality, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-600"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0362f2]" />
                      {speciality}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Reviews Section */}
              <div className="mb-6">
                <h4 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717] mb-3">
                  Reviews
                </h4>
                <div className="space-y-3">
                  {selectedDoctor.reviewsList.map((review) => (
                    <div
                      key={review.id}
                      className="bg-gray-50 rounded-xl p-3 lg:p-4"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 lg:w-4 lg:h-4 ${
                                i < review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-['Poppins:Regular',sans-serif] text-[10px] lg:text-[11px] text-gray-400">
                          {review.date}
                        </span>
                      </div>
                      <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-600 leading-relaxed mb-2">
                        {review.text}
                      </p>
                      <p className="font-['Poppins:SemiBold',sans-serif] text-[11px] lg:text-[12px] text-[#171717]">
                        {review.author}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleBookNow(selectedDoctor)}
                  className="flex-1 bg-[#0362f2] text-white py-2.5 lg:py-3 rounded-xl font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] hover:bg-[#0352d2] transition-colors"
                >
                  Book Now
                </button>
                <button className="px-5 lg:px-6 py-2.5 lg:py-3 rounded-xl border-2 border-gray-200 font-['Poppins:SemiBold',sans-serif] text-[13px] lg:text-[14px] text-gray-600 hover:border-[#0362f2] hover:text-[#0362f2] transition-colors">
                  Chat
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
