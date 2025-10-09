import { CircleArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ellipse, hero_img } from "../../assets/assets.js";
import Buttons from "../UI/Buttons.jsx";
import Navbar from "../UI/Navbar.jsx";
const Hero = () => {
  const { BlueButton, TransparentBgButton } = Buttons;
  return (
    <div>
      <Navbar />

      <section className="mt-10 px-10">
        <section className="flex items-center justify-between">
          <div>
            <div className="bg-[#0362F2]/30 max-w-50 justify-center items-center text-center mb-4">
              <p className="text-bright-blue py-4">Health is 100% wealth</p>
            </div>
            <div>
              <h1 className="text-6xl max-w-[750px]">
                Book Your Medical Appointments with{" "}
                <span className="relative inline-block">
                  ease
                  <img
                    src={ellipse}
                    alt="highlight"
                    className="absolute left-0 top-1/2 w-96 -translate-y-1/2 pointer-events-none"
                  />
                </span>
              </h1>
              <h1 className="text-6xl">
                No more long <span className="text-bright-blue">queues</span>{" "}
              </h1>
              <p className="text-lg mt-2 max-w-[500px]">
                Expert medical advice is just a click away. Access your medical
                records and keep track on your health in general.
              </p>
              <div className="mt-5 flex gap-5 items-center">
                <Link to={"/access"}>
                  <BlueButton text={"Book a meeting"} />
                </Link>
                <TransparentBgButton text={"How it works"}>
                  <CircleArrowRight />
                </TransparentBgButton>
              </div>
            </div>
          </div>

          <div>
            <img
              src={hero_img}
              alt=""
              className="mx-auto lg:mx-0 drop-shadow-xl rounded-xl"
            />
          </div>
        </section>
      </section>
    </div>
  );
};
export default Hero;
