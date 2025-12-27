import React, { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

const SummaryCards = ({ totalUsers, activeUsers, newUsers }) => {
  const { theme } = useContext(ThemeContext);

  const summary = [
    { title: "Total Users", value: totalUsers, color: "blue" },
    { title: "Active Users", value: activeUsers, color: "green" },
    { title: "New Users", value: newUsers, color: "yellow" },
  ];

  const colorMap = {
    blue: { bg: "bg-blue-50 dark:bg-blue-900/30", text: "text-blue-600 dark:text-blue-300" },
    green: { bg: "bg-green-50 dark:bg-green-900/30", text: "text-green-600 dark:text-green-300" },
    yellow: { bg: "bg-yellow-50 dark:bg-yellow-900/30", text: "text-yellow-600 dark:text-yellow-300" },
  };

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {summary.map((item, index) => (
        <div
          key={index}
          className={`p-6 rounded-2xl shadow hover:shadow-xl transition border ${
            theme === "light" ? "bg-white border-gray-100" : "bg-gray-800 border-gray-700"
          } h-64 flex flex-col justify-between`}
        >
          {/* Title */}
          <h1
            className={`text-lg font-medium mb-2 ${
              theme === "light" ? "text-gray-800" : "text-gray-100"
            }`}
          >
            {item.title}
          </h1>

          {/* Value */}
          <h2
            className={`text-4xl font-bold mt-4 ${
              theme === "light" ? "text-gray-900" : "text-gray-100"
            }`}
          >
            {item.value}
          </h2>

          {/* Icon Badge */}
          <div
            className={`${colorMap[item.color].bg} w-16 h-16 rounded-xl flex items-center justify-center self-end`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className={`w-8 h-8 ${colorMap[item.color].text}`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 20.25a8.25 8.25 0 0115 0"
              />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
