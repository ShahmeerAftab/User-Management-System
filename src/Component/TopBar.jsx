import { Menu, Sun, Moon, LogOut, User } from "lucide-react";
import { useContext, useState, useRef, useEffect } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { useNavigate } from "react-router-dom";

const TopBar = ({ onHamburgerClick, search, setSearch }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef();

  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // const goToProfile = () => {
  //   setOpenDropdown(false);
  //   navigate("/users/me"); 
  // };

  return (
    <header
      className={`w-full border-b sticky top-0 z-50 flex items-center justify-between px-4 md:px-6 h-16 transition-colors duration-300 ${
        theme === "light"
          ? "bg-white text-gray-900 border-gray-200 shadow-sm"
          : "bg-gray-800 text-gray-100 border-gray-600 shadow-md"
      }`}
    >
      {/* Left section */}
      <div className="flex items-center space-x-3">
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          onClick={onHamburgerClick}
        >
          <Menu
            className={`w-6 h-6 ${theme === "light" ? "text-gray-900" : "text-gray-100"}`}
          />
        </button>
        <h1 className={`text-2xl font-bold hidden lg:block ${theme === "light" ? "text-gray-700" : "text-gray-100"}`}>User Management System</h1>
      </div>

      {/* Right section */}
      <div className="flex items-center space-x-3 ml-auto">
        {/* Search */}
        <div
          className={`flex items-center rounded-xl px-4 py-2 w-full max-w-xs transition-colors duration-300 ${
            theme === "light" ? "bg-gray-100" : "bg-gray-200"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className={`w-5 h-5 ${theme === "light" ? "text-gray-500" : "text-gray-900"}`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.65 5.65a7.5 7.5 0 0010.6 10.6z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`ml-2 w-full bg-transparent outline-none text-sm ${
              theme === "light" ? "text-gray-900 placeholder-gray-500" : "text-gray-600 placeholder-gray-600"
            }`}
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className={`p-2 rounded-full transition-colors duration-300 ${
            theme === "light" ? "hover:bg-gray-200" : "hover:bg-gray-600"
          }`}
        >
          {theme === "light" ? (
            <Moon className="w-5 h-5 text-gray-700" />
          ) : (
            <Sun className="w-5 h-5 text-yellow-400" />
          )}
        </button>

        {/* User Avatar + Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <div
            className={`w-8 h-8 md:w-9 md:h-9 rounded-full overflow-hidden border cursor-pointer ml-2 shrink-0 ${
              theme === "light" ? "border-gray-200" : "border-gray-500"
            }`}
            onClick={() => setOpenDropdown(!openDropdown)}
          >
            <img
              src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=200"
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Dropdown Menu */}
          {openDropdown && (
            <div
              className={`absolute right-0 mt-2 w-40 bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden z-50`}
            >
              {/* <button
                onClick={goToProfile}
                className="w-full flex items-center px-4 py-2 text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
              >
                <User className="w-4 h-4 mr-2" /> Profile
              </button> */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center px-4 py-2 text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
              >
                <LogOut className="w-4 h-4 mr-2" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
