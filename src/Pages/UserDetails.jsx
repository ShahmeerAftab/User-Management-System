import { useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import UseGet from "../Hook/UseGet";
import { ThemeContext } from "../Context/ThemeContext";

const UserDetailPage = () => {
  const { id } = useParams();
  const { data, error, isLoading } = UseGet(`http://localhost:5000/users/${id}`);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!data) return <p className="text-center mt-10">User not found</p>;

  return (
    <div className="max-w-5xl mx-auto mt-10 p-4">
      <h1 className={`text-2xl font-semibold mb-6 ${theme === "light" ? "text-gray-900" : "text-gray-100"}`}>
        User Details
      </h1>

      <div className={`rounded-2xl shadow-md p-6 flex flex-col md:flex-row gap-6 transition-colors ${
        theme === "light" ? "bg-white border border-gray-100" : "bg-gray-800 border border-gray-700"
      }`}>
        {/* Profile Image */}
        <div className="shrink-0 flex justify-center md:justify-start">
          <img
            src={`https://i.pravatar.cc/150?u=${data.email}`} 
            alt={data.name}
            className="w-32 h-32 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
          />
        </div>

        {/* Details */}
        <div className="flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            <h2 className={`text-xl font-bold ${theme === "light" ? "text-gray-900" : "text-gray-100"}`}>
              {data.name}
            </h2>
            <p className={`text-gray-500 dark:text-gray-300`}>{data.email}</p>
            <p>
              <span className="font-medium">Status: </span>
              <span
                className={`font-semibold ${
                  data.status === "Active"
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {data.status}
              </span>
            </p>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate(`/users/${id}/edit`)}
              className="px-4 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors"
            >
              Edit User
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="px-4 py-2 bg-red-400 text-white rounded-xl hover:bg-red-700 transition-colors"
            >
              Delete User
            </button>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center px-4 z-50"
          onClick={() => setShowDeleteModal(false)}
        >
          <div
            className={`w-full max-w-md rounded-xl shadow-lg p-6 transition-colors ${
              theme === "light" ? "bg-white border border-gray-100" : "bg-gray-800 border border-gray-700"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className={`text-xl font-bold mb-4 ${theme === "light" ? "text-gray-900" : "text-gray-100"}`}>
              Confirm Delete
            </h2>
            <p className={`text-gray-600 dark:text-gray-300 mb-6`}>
              Are you sure you want to delete this user?
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={async () => {
                  await fetch(`http://localhost:5000/users/${id}`, {
                    method: "DELETE",
                  });
                  alert("User deleted successfully");
                  navigate("/users");
                }}
                className="flex-1 bg-red-600 text-white py-2 rounded-xl hover:bg-red-700 transition-colors"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-gray-200 py-2 rounded-xl hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDetailPage;
