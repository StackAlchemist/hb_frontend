// import svgPaths from "@/imports/svg-vp7h8egk6h";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#171717] text-white py-12 sm:py-14 md:py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-[100px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-10 md:mb-12">
          {/* Logo & Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <div className="relative w-[160px] sm:w-[200px] md:w-[234px] h-[40px] sm:h-[50px] md:h-[60px]">
                <p className="absolute left-0 top-0  text-[28px] sm:text-[32px] md:text-[40px] text-white leading-normal not-italic">
                  Medicare
                </p>
                <div className="absolute right-0 top-[4px] sm:top-[6px] md:top-[8px] w-[32px] sm:w-[36px] md:w-[43px] h-[32px] sm:h-[36px] md:h-[43px] overflow-clip"></div>
              </div>
            </div>
            <p className=" text-[14px] sm:text-[15px] md:text-[16px] text-gray-400 leading-relaxed max-w-[300px]">
              Making healthcare accessible and convenient for everyone.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className=" text-[18px] sm:text-[19px] md:text-[20px] mb-4 sm:mb-5 md:mb-6">
              Quick Links
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a
                  href="#home"
                  className=" text-[14px] sm:text-[15px] md:text-[16px] text-gray-400 hover:text-[#0362f2] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className=" text-[14px] sm:text-[15px] md:text-[16px] text-gray-400 hover:text-[#0362f2] transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#doctors"
                  className=" text-[14px] sm:text-[15px] md:text-[16px] text-gray-400 hover:text-[#0362f2] transition-colors"
                >
                  Doctors
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className=" text-[14px] sm:text-[15px] md:text-[16px] text-gray-400 hover:text-[#0362f2] transition-colors"
                >
                  How it Works
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className=" text-[18px] sm:text-[19px] md:text-[20px] mb-4 sm:mb-5 md:mb-6">
              Services
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              <li className=" text-[14px] sm:text-[15px] md:text-[16px] text-gray-400">
                Online Booking
              </li>
              <li className=" text-[14px] sm:text-[15px] md:text-[16px] text-gray-400">
                Video Consultation
              </li>
              <li className=" text-[14px] sm:text-[15px] md:text-[16px] text-gray-400">
                Health Records
              </li>
              <li className=" text-[14px] sm:text-[15px] md:text-[16px] text-gray-400">
                24/7 Support
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-700 mb-6 sm:mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
          <p className=" text-[13px] sm:text-[14px] text-gray-400 text-center sm:text-left">
            © 2026 Medicare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
