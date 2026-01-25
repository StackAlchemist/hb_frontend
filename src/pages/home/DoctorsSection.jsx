import { Star } from "lucide-react";

const doctors = [
  {
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    experience: "15 years",
    rating: 4.9,
    reviews: 234,
    query: "female doctor medical",
  },
  {
    name: "Dr. Michael Chen",
    specialty: "Pediatrician",
    experience: "12 years",
    rating: 4.8,
    reviews: 189,
    query: "male doctor medical",
  },
  {
    name: "Dr. Emily Rodriguez",
    specialty: "Dermatologist",
    experience: "10 years",
    rating: 4.9,
    reviews: 276,
    query: "female doctor hospital",
  },
  {
    name: "Dr. James Wilson",
    specialty: "Orthopedic Surgeon",
    experience: "18 years",
    rating: 5.0,
    reviews: 312,
    query: "male surgeon medical",
  },
];

const DoctorsSection = () => {
  return (
    <section id="doctors" className="bg-gray-50 py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12 px-4 sm:px-6 lg:px-12">
          <h2 className=" text-3xl sm:text-4xl lg:text-5xl text-[#171717] mb-3">
            Meet Our Doctors
          </h2>
          <p className="font-['Poppins:Regular',sans-serif] text-base sm:text-lg text-gray-600 max-w-[600px] mx-auto">
            Experienced and certified healthcare professionals dedicated to your
            wellbeing
          </p>
        </div>

        {/* Mobile: Horizontal scroll */}
        <div className="lg:hidden overflow-x-auto px-4 sm:px-6 pb-4 scrollbar-hide">
          <div className="flex gap-4 sm:gap-5">
            {doctors.map((doctor, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[260px] sm:w-[280px] bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="aspect-[4/3] bg-gray-200">
                  <img
                    src={`https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop`}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4">
                  <h3 className=" text-lg text-[#171717] mb-1">
                    {doctor.name}
                  </h3>

                  <p className="font-['Poppins:Regular',sans-serif] text-sm text-[#0362f2] mb-1">
                    {doctor.specialty}
                  </p>

                  <p className="font-['Poppins:Regular',sans-serif] text-xs text-gray-600 mb-3">
                    {doctor.experience} experience
                  </p>

                  <div className="flex items-center gap-1.5 mb-3">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className=" text-sm text-[#171717]">
                      {doctor.rating}
                    </span>
                    <span className="font-['Poppins:Regular',sans-serif] text-xs text-gray-500">
                      ({doctor.reviews})
                    </span>
                  </div>

                  <button className="w-full bg-[#0362f2] text-white py-2 rounded-lg font-['Poppins:Medium',sans-serif] text-sm hover:bg-[#0352d2] transition-colors">
                    Book Appointment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Grid layout */}
        <div className="hidden lg:grid grid-cols-4 gap-5 px-12">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="aspect-[4/3] bg-gray-200">
                <img
                  src={`https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop`}
                  alt={doctor.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5">
                <h3 className=" text-lg text-[#171717] mb-1">{doctor.name}</h3>

                <p className="font-['Poppins:Regular',sans-serif] text-sm text-[#0362f2] mb-1">
                  {doctor.specialty}
                </p>

                <p className="font-['Poppins:Regular',sans-serif] text-xs text-gray-600 mb-3">
                  {doctor.experience} experience
                </p>

                <div className="flex items-center gap-1.5 mb-3">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className=" text-sm text-[#171717]">
                    {doctor.rating}
                  </span>
                  <span className="font-['Poppins:Regular',sans-serif] text-xs text-gray-500">
                    ({doctor.reviews})
                  </span>
                </div>

                <button className="w-full bg-[#0362f2] text-white py-2.5 rounded-lg font-['Poppins:Medium',sans-serif] text-sm hover:bg-[#0352d2] transition-colors">
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default DoctorsSection;
