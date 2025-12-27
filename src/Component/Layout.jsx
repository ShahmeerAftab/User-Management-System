import React, { useContext, useState } from "react";
import { Outlet } from "react-router-dom";
import TopBar from "./TopBar";
import Footer from "./Footer";
import Sidebar from "./SideBar";
import { ThemeContext } from "../Context/ThemeContext";

const Layout = () => {
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`flex min-h-screen ${
        theme === "light"
          ? "bg-gray-50 text-gray-900"
          : "bg-gray-700 text-gray-100"
      }`}
    >
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <div className="flex-1 flex flex-col">
        <TopBar
          onHamburgerClick={() => setSidebarOpen(true)}
          search={search}
          setSearch={setSearch}
        />

        <main
          className={`flex-1 p-6 md:p-8 lg:p-10 overflow-y-auto transition-colors duration-300 ${
            theme === "light" ? "bg-gray-50" : "bg-gray-800"
          } rounded-tl-3xl rounded-tr-3xl`}
        >
          <Outlet context={{ search, setSearch }}/>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Layout;
