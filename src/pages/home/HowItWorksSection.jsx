import { UserPlus, Search, Calendar, Video } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    number: "01",
    title: "Create Account",
    description:
      "Sign up in minutes with your basic information and start your healthcare journey.",
  },
  {
    icon: Search,
    number: "02",
    title: "Find Your Doctor",
    description:
      "Browse through our network of verified doctors and specialists in your area.",
  },
  {
    icon: Calendar,
    number: "03",
    title: "Book Appointment",
    description:
      "Select a convenient time slot and confirm your appointment instantly.",
  },
  {
    icon: Video,
    number: "04",
    title: "Get Consultation",
    description:
      "Meet your doctor in person or through video call from the comfort of your home.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-[100px]">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className=" text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px] text-[#171717] mb-2 sm:mb-4">
            How It Works
          </h2>
          <p className="font-['Poppins:Regular',sans-serif] text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] text-gray-600 max-w-[700px] mx-auto px-4">
            Getting started with Medicare is simple and straightforward
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative">
          {/* Connection Lines - Hidden on mobile */}
          <div
            className="hidden lg:block absolute top-16 h-[2px] bg-[#0362f2]/20 -z-10"
            style={{ left: "10%", right: "10%" }}
          />

          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-[20px] p-6 md:p-8 border-2 border-gray-100 hover:border-[#0362f2] transition-colors">
                {/* Number Badge */}
                <div className="absolute -top-4 sm:-top-6 left-6 md:left-8 w-10 h-10 sm:w-12 sm:h-12 bg-[#0362f2] rounded-full flex items-center justify-center">
                  <span className="font-['Poppins:Bold',sans-serif] text-white text-[16px] sm:text-[18px]">
                    {step.number}
                  </span>
                </div>

                <div className="w-14 h-14 md:w-16 md:h-16 bg-[#0362f2]/10 rounded-full flex items-center justify-center mb-4 md:mb-6 mt-4 md:mt-4">
                  <step.icon className="w-7 h-7 md:w-8 md:h-8 text-[#0362f2]" />
                </div>

                <h3 className=" text-[20px] md:text-[24px] text-[#171717] mb-2 md:mb-3">
                  {step.title}
                </h3>

                <p className="font-['Poppins:Regular',sans-serif] text-[14px] md:text-[16px] text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
