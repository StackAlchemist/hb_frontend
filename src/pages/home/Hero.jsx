import { CircleArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ellipse, hero_img } from "../../assets/assets.js";
import Buttons from "../../components/UI/Buttons.jsx";
import Navbar from "../../components/UI/Navbar.jsx";

const Hero = () => {
  const { BlueButton, TransparentBgButton } = Buttons;
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="mt-6 sm:mt-8 lg:mt-10 px-4 sm:px-6 lg:px-10">
        <section className="flex flex-col-reverse  lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Text Content */}
          <div className="w-full lg:w-auto">
            <div className="bg-[#0362F2]/30 w-fit px-6 py-2 rounded-full mx-auto lg:mx-0 mb-4 sm:mb-6">
              <p className="text-bright-blue text-sm sm:text-base">
                Health is 100% wealth
              </p>
            </div>

            <div className="text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold max-w-full lg:max-w-[750px] mx-auto lg:mx-0">
                Book Your Medical Appointments with{" "}
                <span className="relative inline-block">
                  ease
                  <img
                    src={ellipse}
                    alt="highlight"
                    className="absolute left-0 top-1/2 w-full max-w-[200px] sm:max-w-[300px] lg:max-w-[400px] -translate-y-1/2 pointer-events-none"
                  />
                </span>
              </h1>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-2">
                No more long <span className="text-bright-blue">queues</span>
              </h1>

              <p className="text-base sm:text-lg mt-4 sm:mt-6 max-w-full sm:max-w-[500px] mx-auto lg:mx-0">
                Expert medical advice is just a click away. Access your medical
                records and keep track on your health in general.
              </p>

              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4 sm:gap-5 items-center justify-center lg:justify-start">
                <Link to={"/access"} className="w-full sm:w-auto">
                  <BlueButton text={"Book a meeting"} />
                </Link>
                <div className="w-full sm:w-auto flex justify-center lg:justify-start">
                  <TransparentBgButton text={"How it works"}>
                    <CircleArrowRight />
                  </TransparentBgButton>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="w-full lg:w-auto mt-8 lg:mt-0">
            <img
              src={hero_img}
              alt="Medical professional"
              className="w-full max-w-md sm:max-w-lg lg:max-w-xl mx-auto lg:mx-0 drop-shadow-xl rounded-xl"
            />
          </div>
        </section>
      </section>
    </div>
  );
};

export default Hero;
