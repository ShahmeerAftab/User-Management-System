import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import UserCard from "../Component/UserCard";
import UseGet from "../Hook/UseGet";
import { ThemeContext } from "../Context/ThemeContext";

const UsersPage = () => {
  const { theme } = useContext(ThemeContext);
  const { search } = useOutletContext(); // ✅ search Layout se aa raha
  const navigate = useNavigate();

  const { data, error, isLoading } = UseGet("http://localhost:5000/users");

  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 6;

  // Add status & avatar
  useEffect(() => {
    if (data) {
      const updatedUsers = data.map((user, index) => ({
        ...user,
        status: index % 2 === 0 ? "Active" : "Inactive",
        avatar: `https://i.pravatar.cc/150?u=${user.email}`,
      }));
      setUsers(updatedUsers);
    }
  }, [data]);

  // 🔄 Reset pagination when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // 🔍 SEARCH FILTER
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  // 📄 Pagination (FILTERED users)
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  // ❌ Delete user
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/users/${id}`, {
        method: "DELETE",
      });
      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <div
      className={`relative min-h-screen p-6 transition-colors duration-300 ${
        theme === "light"
          ? "bg-gray-50 text-gray-900"
          : "bg-gray-800 text-gray-100"
      }`}
    >
      {/* Add User */}
      <button
        onClick={() => navigate("/users/add")}
        className="absolute top-0 right-0 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition"
      >
        Add User
      </button>

      <h1 className="text-2xl font-semibold mb-6 mt-2">All Users</h1>

      {isLoading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* Users Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        {currentUsers.map((user) => (
          <UserCard key={user.id} user={user} onDelete={handleDelete} />
        ))}
      </div>

      {/* Empty State */}
      {!isLoading && filteredUsers.length === 0 && (
        <p className="text-center text-gray-400 mt-10">
          No users found
        </p>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center items-center gap-2 mt-8">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded transition ${
              theme === "light"
                ? "bg-gray-200 hover:bg-gray-300"
                : "bg-gray-700 hover:bg-gray-600"
            } disabled:opacity-50`}
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-2 rounded transition ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : theme === "light"
                  ? "bg-gray-200 hover:bg-gray-300"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() =>
              setCurrentPage((p) => Math.min(p + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded transition ${
              theme === "light"
                ? "bg-gray-200 hover:bg-gray-300"
                : "bg-gray-700 hover:bg-gray-600"
            } disabled:opacity-50`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default UsersPage;
