import React, { useContext } from "react";
import { Home, Users, Shield, Settings, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeContext } from "../Context/ThemeContext";

const Sidebar = ({ open, setOpen }) => {
  const { theme } = useContext(ThemeContext);
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: Home, path: "/" },
    { name: "Users", icon: Users, path: "/users" },
    { name: "Roles", icon: Shield, path: "/role" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Desktop Sidebar */}
      <div
        className={`hidden md:flex md:flex-col w-64 h-screen sticky top-0 p-6 transition-colors duration-300 ${
          theme === "light" ? "bg-white text-teal-800" : "bg-gray-800 text-gray-100"
        }`}
      >
        <h2 className="text-2xl font-bold mb-10">Menu</h2>

        <ul className="space-y-6 text-lg font-medium">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <li
                key={idx}
                className={`flex items-center gap-3 p-2 rounded-lg transition-colors duration-300 cursor-pointer ${
                  isActive(item.path)
                    ? "bg-teal-100 dark:bg-teal-600 text-teal-800 dark:text-white font-semibold"
                    : theme === "light"
                    ? "hover:bg-gray-300 hover:text-gray-100"
                        : "hover:bg-gray-400 hover:text-gray-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                <Link to={item.path}>{item.name}</Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile Sidebar */}
      {open && (
        <>
          <div
            className={`fixed top-0 left-0 h-full w-64 shadow-xl z-50 p-6 transition-colors duration-300 md:hidden ${
              theme === "light" ? "bg-white text-teal-800" : "bg-gray-800 text-gray-100"
            }`}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Menu</h2>
              <button onClick={() => setOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <ul className="space-y-6 text-lg font-medium">
              {menuItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li
                    key={idx}
                    className={`flex items-center gap-3 p-2 rounded-lg transition-colors duration-300 cursor-pointer ${
                      isActive(item.path)
                        ? "bg-teal-100 dark:bg-teal-600 text-teal-800 dark:text-teal-800 font-semibold"
                        : theme === "light"
                          ? "hover:bg-gray-300 hover:text-gray-100"
                        : "hover:bg-gray-400 hover:text-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <Link
                      to={item.path}
                      onClick={() => setOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
            onClick={() => setOpen(false)}
          />
        </>
      )}
    </>
  );
};

export default Sidebar;
