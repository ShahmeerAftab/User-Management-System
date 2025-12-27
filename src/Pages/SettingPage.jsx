import React, { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { Sun, Moon } from "lucide-react";

const SettingsPage = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Page Header */}
      {/* <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white transition-colors">
        Settings
      </h1> */}

      {/* Theme Card */}
      <div className="bg-white  dark:bg-gray-800 shadow-md rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors">
        {/* Card Info */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 transition-colors">
            Theme
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 transition-colors">
            Switch between light and dark mode
          </p>
        </div>

        {/* Toggle Button */}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          {theme === "light" ? (
            <>
              <Moon className="w-5 h-5" />
              Dark Mode
            </>
          ) : (
            <>
              <Sun className="w-5 h-5 text-yellow-400" />
              Light Mode
            </>
          )}
        </button>
      </div>

      {/* Optional: Other Settings Cards */}
      <div className="mt-6 space-y-4">
        {/* Example Card */}
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-4 transition-colors">
          <h3 className="font-semibold text-gray-300">
            Account Settings
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            Manage your account preferences and password.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
