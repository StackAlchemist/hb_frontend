import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "../../assets/assets";
import Buttons from "./Buttons";

const Navbar = () => {
  const { BlueButton } = Buttons;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-10 py-4">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <nav>
          <Link to="/">
            <Logo className="w-60 cursor-pointer" />
          </Link>
        </nav>

        {/* Desktop Navigation */}
        <div className="hidden md:flex justify-center items-center gap-6">
          <button
            onClick={() => scrollToSection("home")}
            className="hover:text-blue-600 transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="hover:text-blue-600 transition-colors cursor-pointer"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("doctors")}
            className="hover:text-blue-600 transition-colors cursor-pointer"
          >
            Doctors
          </button>
          <button
            onClick={() => scrollToSection("how-it-works")}
            className="hover:text-blue-600 transition-colors cursor-pointer"
          >
            How it works
          </button>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <Link to={"/access"}>
            <BlueButton text={"Book a meeting"} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t pt-4">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("home")}
              className="py-2 px-4 hover:bg-gray-100 rounded-lg transition-colors text-left"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="py-2 px-4 hover:bg-gray-100 rounded-lg transition-colors text-left"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("doctors")}
              className="py-2 px-4 hover:bg-gray-100 rounded-lg transition-colors text-left"
            >
              Doctors
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="py-2 px-4 hover:bg-gray-100 rounded-lg transition-colors text-left"
            >
              How it works
            </button>
            <Link to={"/access"} onClick={toggleMenu}>
              <BlueButton text={"Book a meeting"} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
