import React, { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

const Footer = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <footer
      className={`w-full p-4 text-center text-sm border-t transition-colors duration-300 ${
        theme === "light"
          ? "bg-white text-gray-500 border-gray-200"
          : "bg-gray-800 text-gray-300 border-gray-600"
      }`}
    >
      &copy; 2025 MyCompany. All rights reserved. | Version 1.0.0
    </footer>
  );
};

export default Footer;
