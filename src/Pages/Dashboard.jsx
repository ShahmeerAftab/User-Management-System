import React from "react";
import Layout from "../Component/Layout";
import SummaryCards from "../Component/SummaryCards";
import UseGet from "../Hook/UseGet";

const DashboardPage = () => {
  const { data, error, isLoading } = UseGet("http://localhost:5000/users");

  const usersWithStatus = data?.map((user, index) => ({
    ...user,
    status: index % 2 === 0 ? "Active" : "New",
  }));

  const totalUsers = usersWithStatus?.length || 0;
  const activeUser = usersWithStatus?.filter((user) => user.status === "Active").length || 0;
  const newUsers = usersWithStatus?.filter((user) => user.status === "New").length || 0;

  return (
    <>
      {/* Page Heading */}
      <div className="mb-8 bg-blue-50 dark:bg-gray-800 p-6 rounded-2xl shadow">
        <h1 className="text-3xl font-bold text-blue-900 dark:text-white">
          Dashboard Overview
        </h1>
        <p className="text-blue-700 dark:text-gray-300 mt-1">
          Overview of users and their statuses
        </p>
      </div>

      {/* Loading / Error */}
      {isLoading && (
        <p className="text-blue-700 dark:text-gray-300">Loading data...</p>
      )}
      {error && (
        <p className="text-red-500 dark:text-red-400 font-medium">{error}</p>
      )}

      {/* Summary Cards */}
      {!isLoading && data && (
        <SummaryCards
          totalUsers={totalUsers}
          activeUsers={activeUser}
          newUsers={newUsers}
        />
      )}
    </>
  );
};

export default DashboardPage;
