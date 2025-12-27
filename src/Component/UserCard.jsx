import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import DeleteModal from "../Pages/DeleteModal";
import { ThemeContext } from "../Context/ThemeContext";

const UserCard = ({ user, onDelete }) => {
  const navigate = useNavigate();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const { theme } = useContext(ThemeContext);

  const handleDelete = async () => {
    await onDelete(user.id);
    setIsDeleteOpen(false);
  };

  return (
    <div
      className={`rounded-2xl shadow hover:shadow-xl transition p-6 border cursor-pointer flex flex-col justify-between ${
        theme === "light"
          ? "bg-white border-gray-100"
          : "bg-gray-800 border-gray-700"
      }`}
      onClick={() => navigate(`/users/${user.id}`)}
    >
      {/* Avatar + Name */}
      <div className="flex items-center space-x-4 mb-4">
        <img
          src={user.avatar || `https://i.pravatar.cc/150?u=${user.email}`}
          alt={user.name}
          className="w-16 h-16 rounded-full object-cover border border-gray-200 dark:border-gray-600"
        />
        <div className="flex-1">
          <h2 className={`${theme === "light" ? "text-gray-900" : "text-gray-100"} text-lg font-semibold`}>
            {user.name}
          </h2>
          <p className={`${theme === "light" ? "text-gray-500" : "text-gray-400"} text-sm`}>
            {user.role || "User"}
          </p>
        </div>
      </div>

      {/* Details */}
      <div className={`${theme === "light" ? "text-gray-600" : "text-gray-300"} space-y-2 text-sm mb-4`}>
        <p>
          <span className="font-medium">Email: </span> {user.email}
        </p>
        <p>
          <span className="font-medium">Phone: </span> {user.phone || "N/A"}
        </p>
        <p>
          <span className="font-medium">Status: </span>
          <span
            className={`px-2 py-1 rounded-full text-xs ml-1 ${
              user.status === "Active"
                ? "bg-green-100 text-green-700 dark:bg-green-700 dark:text-green-100"
                : "bg-red-100 text-red-700 dark:bg-red-700 dark:text-red-100"
            }`}
          >
            {user.status}
          </span>
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-between mt-auto gap-2 flex-wrap">
        <button
          className="flex-1 px-3 py-2 rounded-xl bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-200 font-semibold text-sm hover:bg-blue-100 dark:hover:bg-blue-800 transition"
          onClick={(e) => { e.stopPropagation(); navigate(`/users/${user.id}`); }}
        >
          View
        </button>

        <button
          className="flex-1 px-3 py-2 rounded-xl bg-yellow-50 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-200 font-semibold text-sm hover:bg-yellow-100 dark:hover:bg-yellow-800 transition"
          onClick={(e) => { e.stopPropagation(); navigate(`/users/${user.id}/edit`); }}
        >
          Edit
        </button>

        <button
          className="flex-1 px-3 py-2 rounded-xl bg-red-50 dark:bg-red-900 text-red-600 dark:text-red-200 font-semibold text-sm hover:bg-red-100 dark:hover:bg-red-800 transition"
          onClick={(e) => { e.stopPropagation(); setIsDeleteOpen(true); }}
        >
          Delete
        </button>
      </div>

      {/* Delete Modal */}
      <DeleteModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
        itemName="user"
      />
    </div>
  );
};

export default UserCard;
