/* eslint-disable no-unused-vars */
import {
  Calendar,
  User,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
  AlertCircle,
  History,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, NavLink } from "react-router-dom";

const menuItems = [
  {
    id: "overview",
    icon: LayoutDashboard,
    label: "Overview",
    path: "/doctor-dashboard",
  },
  {
    id: "pending",
    icon: AlertCircle,
    label: "Pending Requests",
    path: "/doctor-dashboard/pending",
  },
  {
    id: "schedule",
    icon: Calendar,
    label: "My Schedule",
    path: "/doctor-dashboard/schedule",
  },
  {
    id: "history",
    icon: History,
    label: "History",
    path: "/doctor-dashboard/history",
  },
  {
    id: "profile",
    icon: User,
    label: "Profile",
    path: "/doctor-dashboard/profile",
  },
];

export function DoctorSidebar({ activeTab, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleMobileNav = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-[#0362f2] text-white rounded-lg flex items-center justify-center shadow-lg"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed left-0 top-0 bottom-0 z-40 bg-white border-r border-gray-200 flex flex-col items-center py-6 transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          w-64 lg:w-20
        `}
      >
        {/* Logo */}
        <div className="mb-8 lg:mb-8">
          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
            <svg
              className="w-7 h-7"
              fill="none"
              viewBox="0 0 32 37"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M16 0C7.163 0 0 7.163 0 16c0 8.837 7.163 16 16 16s16-7.163 16-16c0-8.837-7.163-16-16-16zm0 29c-7.18 0-13-5.82-13-13S8.82 3 16 3s13 5.82 13 13-5.82 13-13 13z"
                fill="white"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M16 8c-4.411 0-8 3.589-8 8s3.589 8 8 8 8-3.589 8-8-3.589-8-8-8zm0 13c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5-2.243 5-5 5z"
                fill="white"
              />
            </svg>
          </div>
        </div>

        {/* Menu Items - Desktop */}
        <nav className="hidden lg:flex flex-col gap-4 w-full px-4 lg:px-0 lg:items-center">
          {menuItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === "/doctor-dashboard"}
              className={({ isActive }) => `
                w-full lg:w-12 h-12 rounded-xl flex items-center lg:justify-center gap-3 px-4 lg:px-0 transition-all
                ${
                  isActive
                    ? "bg-[#0362f2] text-white shadow-lg"
                    : "text-gray-400 hover:bg-gray-100 hover:text-[#0362f2]"
                }
              `}
              title={item.label}
            >
              <item.icon className="w-6 h-6 flex-shrink-0" />
              <span className="lg:hidden font-['Poppins:Medium',sans-serif] text-[15px]">
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Menu Items - Mobile */}
        <nav className="lg:hidden flex-1 flex flex-col gap-4 w-full px-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMobileNav(item.path)}
              className={`
                w-full h-12 rounded-xl flex items-center gap-3 px-4 transition-all
                ${
                  activeTab === item.id
                    ? "bg-[#0362f2] text-white shadow-lg"
                    : "text-gray-400 hover:bg-gray-100 hover:text-[#0362f2]"
                }
              `}
            >
              <item.icon className="w-6 h-6 flex-shrink-0" />
              <span className="font-['Poppins:Medium',sans-serif] text-[15px]">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        {/* Bottom Items */}
        <div className="flex flex-col gap-4 w-full px-4 lg:px-0 lg:items-center">
          <button
            onClick={handleLogout}
            className="w-full lg:w-12 h-12 rounded-xl flex items-center lg:justify-center gap-3 px-4 lg:px-0 text-gray-400 hover:bg-gray-100 hover:text-red-500 transition-all"
            title="Logout"
          >
            <LogOut className="w-6 h-6 flex-shrink-0" />
            <span className="lg:hidden font-['Poppins:Medium',sans-serif] text-[15px]">
              Logout
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
