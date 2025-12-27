import React, { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext"; // Light/Dark theme
import UseGet from "../Hook/UseGet";
import UsePost from "../Hook/UsePost";
import UsePut from "../Hook/UsePut";
import UseDelete from "../Hook/UseDelete";

const RolePage = () => {
  const { theme } = useContext(ThemeContext);
  const { data, isLoading, error } = UseGet("http://localhost:5000/roles");
  const { postData } = UsePost();
  const { update } = UsePut();
  const { deleteData } = UseDelete();

  const [roles, setRoles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  console.log(setCurrentPage);
  
  const rolesPerPage = 6;

  const [formVisible, setFormVisible] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "Active",
  });

  // Load data into roles state
  useEffect(() => {
    if (data) setRoles(data);
  }, [data]);

  // Pagination calculation
  const totalPages = Math.ceil(roles.length / rolesPerPage);
  console.log(totalPages);
  
  const indexOfLastRole = currentPage * rolesPerPage;
  const indexOfFirstRole = indexOfLastRole - rolesPerPage;
  const currentRoles = roles.slice(indexOfFirstRole, indexOfLastRole);

  // Form handlers
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) return alert("Role name is required");

    try {
      if (editingRole) {
        const id = Number(editingRole.id);
        const payload = { ...formData };
        await update(`http://localhost:5000/roles/${id}`, payload);
        setRoles((prev) =>
          prev.map((r) => (Number(r.id) === id ? { ...r, ...payload } : r))
        );
      } else {
        const newId =
          roles.length > 0
            ? Math.max(...roles.map((r) => Number(r.id))) + 1
            : 1;
        const newRole = { id: newId, ...formData };
        await postData("http://localhost:5000/roles", newRole);
        setRoles((prev) => [...prev, newRole]);
      }

      setFormVisible(false);
      setEditingRole(null);
      setFormData({ name: "", description: "", status: "Active" });
    } catch (err) {
      alert("Error saving role. Check console.");
      console.error(err);
    }
  };

  const handleEdit = (role) => {
    setEditingRole(role);
    setFormData({ ...role });
    setFormVisible(true);
  };

  const handleDelete = async (role) => {
    if (!window.confirm("Are you sure you want to delete this role?")) return;

    try {
      await deleteData(`http://localhost:5000/roles/${role.id}`);
      setRoles((prev) => prev.filter((r) => r.id !== role.id));
    } catch (err) {
      alert("Error deleting role. Check console.");
      console.error(err);
    }
  };

  return (
     <div
      className={`min-h-screen p-6 transition-colors duration-300 ${
        theme === "light" ? "bg-gray-50 text-gray-900" : "bg-gray-800 text-gray-100"
      }`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Roles</h1>
        <button
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          onClick={() => {
            setFormVisible(true);
            setEditingRole(null);
            setFormData({ name: "", description: "", status: "Active" });
          }}
        >
          Add Role
        </button>
      </div>

      {/* Form */}
      {formVisible && (
        <form
          onSubmit={handleSubmit}
          className={`p-6 rounded-xl shadow-md mb-6 space-y-4 transition-colors ${
            theme === "light" ? "bg-white" : "bg-gray-700"
          }`}
        >
          <input
            type="text"
            name="name"
            placeholder="Role Name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full border px-4 py-2 rounded-lg transition-colors ${
              theme === "light"
                ? "border-gray-300 bg-gray-50 text-gray-900"
                : "border-gray-600 bg-gray-800 text-gray-100"
            }`}
          />
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className={`w-full border px-4 py-2 rounded-lg transition-colors ${
              theme === "light"
                ? "border-gray-300 bg-gray-50 text-gray-900"
                : "border-gray-600 bg-gray-800 text-gray-100"
            }`}
          />
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={`w-full border px-4 py-2 rounded-lg transition-colors ${
              theme === "light"
                ? "border-gray-300 bg-gray-50 text-gray-900"
                : "border-gray-600 bg-gray-800 text-gray-100"
            }`}
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
          <div className="flex gap-3">
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              {editingRole ? "Save Changes" : "Add Role"}
            </button>
            <button
              type="button"
              className={`px-4 py-2 rounded-lg transition-colors ${
                theme === "light"
                  ? "bg-gray-300 text-gray-800"
                  : "bg-gray-600 text-gray-200"
              }`}
              onClick={() => setFormVisible(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Role Cards */}
      {isLoading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <div
            key={role.id}
            className={`p-5 rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-colors ${
              theme === "light" ? "bg-white border border-gray-300" : "bg-gray-700 border border-gray-600"
            }`}
          >
            <h2 className="text-lg text-teal-800 font-bold mb-2">{role.name}</h2>
            <p className="mb-3 text-yellow-700">{role.description || "No description"}</p>
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 ${
                role.status === "Active"
                  ? "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200"
                  : "bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200"
              }`}
            >
              {role.status}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(role)}
                className="flex-1 px-3 py-2 rounded-xl bg-yellow-50 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-200 font-semibold text-sm hover:bg-yellow-100 dark:hover:bg-yellow-800 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(role)}
                className="flex-1 px-3 py-2 rounded-xl bg-red-50 dark:bg-red-900 text-red-600 dark:text-red-200 font-semibold text-sm hover:bg-red-100 dark:hover:bg-red-800 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RolePage;
