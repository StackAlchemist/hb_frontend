import { Activity, Calendar, FileText, Clock } from "lucide-react";

const services = [
  {
    icon: Calendar,
    title: "Easy Booking",
    description:
      "Schedule appointments with your preferred doctors in just a few clicks. No phone calls needed.",
  },
  {
    icon: Activity,
    title: "Health Monitoring",
    description:
      "Track your health metrics and medical history all in one secure place.",
  },
  {
    icon: FileText,
    title: "Medical Records",
    description:
      "Access your prescriptions, lab results, and medical documents anytime, anywhere.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description:
      "Get assistance whenever you need it with our round-the-clock customer support.",
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="bg-gray-50 py-12 sm:py-16 lg:py-20 min-h-auto"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12 px-4 sm:px-6 lg:px-12">
          <h2 className=" pt-10 text-3xl sm:text-4xl lg:text-5xl text-[#171717] mb-3">
            Our Services
          </h2>
          <p className=" text-base sm:text-lg text-gray-600 max-w-[600px] mx-auto">
            Comprehensive healthcare solutions designed to make your medical
            journey seamless and stress-free
          </p>
        </div>

        {/* Mobile & Tablet: Horizontal scroll */}
        <div className="lg:hidden overflow-x-auto px-4 sm:px-6 pb-4 scrollbar-hide">
          <div className="flex gap-4 sm:gap-5">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[280px] sm:w-[300px] bg-white border-2 border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-[#0362f2] transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#0362f2]/10 rounded-full flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-[#0362f2]" />
                </div>
                <h3 className=" text-lg text-[#171717] mb-2">
                  {service.title}
                </h3>
                <p className="font-['Poppins:Regular',sans-serif] text-sm text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Grid layout */}
        <div className="hidden lg:grid grid-cols-4 gap-5 px-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-[#0362f2] transition-all duration-300"
            >
              <div className="w-14 h-14 bg-[#0362f2]/10 rounded-full flex items-center justify-center mb-5">
                <service.icon className="w-7 h-7 text-[#0362f2]" />
              </div>
              <h3 className=" text-xl text-[#171717] mb-2">{service.title}</h3>
              <p className="font-['Poppins:Regular',sans-serif] text-sm text-gray-600 leading-relaxed">
                {service.description}
              </p>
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

export default ServicesSection;
