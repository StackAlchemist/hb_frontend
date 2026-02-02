import {
  Home,
  Search,
  Calendar,
  FileText,
  User,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const menuItems = [
  {
    id: "dashboard",
    icon: Home,
    label: "Dashboard",
    path: "/patient-dashboard",
  },
  {
    id: "find-doctor",
    icon: Search,
    label: "Find Doctor",
    path: "/patient-dashboard/find-doctor",
  },
  {
    id: "appointment",
    icon: Calendar,
    label: "Appointments",
    path: "/patient-dashboard/appointments",
  },
  {
    id: "records",
    icon: FileText,
    label: "Records",
    path: "/patient-dashboard/records",
  },
  {
    id: "profile",
    icon: User,
    label: "Profile",
    path: "/patient-dashboard/profile",
  },
];

export default function DashboardSidebar({ activeTab, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleNavigate = (tab) => {
    if (onNavigate) {
      onNavigate(tab);
    } else {
      const routeMap = {
        dashboard: "/patient-dashboard",
        "find-doctor": "/patient-dashboard/find-doctor",
        appointment: "/patient-dashboard/appointments",
        records: "/patient-dashboard/records",
        profile: "/patient-dashboard/profile",
      };

      if (routeMap[tab]) {
        navigate(routeMap[tab]);
      }
    }
    setIsOpen(false);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center shadow-lg"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 bottom-0 z-40 bg-white border-r border-gray-200 flex flex-col items-center py-6 transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          w-64 lg:w-20
        `}
        aria-label="Dashboard navigation"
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

        {/* Menu Items */}
        <nav className="flex-1 flex flex-col gap-4 w-full px-4 lg:px-0 lg:items-center">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`
                w-full lg:w-12 h-12 rounded-xl flex items-center lg:justify-center gap-3 px-4 lg:px-0 transition-all
                ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-400 hover:bg-gray-100 hover:text-blue-600"
                }
              `}
              title={item.label}
              aria-label={item.label}
              aria-current={activeTab === item.id ? "page" : undefined}
            >
              <item.icon className="w-6 h-6 flex-shrink-0" />
              <span className="lg:hidden text-base font-medium">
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
            aria-label="Logout"
          >
            <LogOut className="w-6 h-6 flex-shrink-0" />
            <span className="lg:hidden text-base font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
