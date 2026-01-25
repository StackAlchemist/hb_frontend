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

  return (
    <div className="px-4 sm:px-6 lg:px-10 py-4">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <nav>
          <div>
            <Logo className="w-60 " />
          </div>
        </nav>

        {/* Desktop Navigation */}
        <div className="hidden md:flex justify-center items-center gap-6">
          <Link className="hover:text-blue-600 transition-colors">Home</Link>
          <Link className="hover:text-blue-600 transition-colors">
            Services
          </Link>
          <Link className="hover:text-blue-600 transition-colors">Doctors</Link>
          <Link className="hover:text-blue-600 transition-colors">
            How it works
          </Link>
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
            <Link
              className="py-2 px-4 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={toggleMenu}
            >
              Home
            </Link>
            <Link
              className="py-2 px-4 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={toggleMenu}
            >
              Services
            </Link>
            <Link
              className="py-2 px-4 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={toggleMenu}
            >
              Doctors
            </Link>
            <Link
              className="py-2 px-4 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={toggleMenu}
            >
              How it works
            </Link>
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
