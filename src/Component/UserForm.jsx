import React from "react";

const UserForm = ({
  formData,
  onChange,
  onSubmit,
  isSubmitting,
  buttonText,
}) => {
  return (
    <div className="max-w-3xl mx-auto mt-10">
      {/* Optional Title
      {title && (
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white text-center">
          {title}
        </h1>
      )} */}

      <form
        onSubmit={onSubmit}
        className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg space-y-6 border border-gray-100 dark:border-gray-700 transition-colors duration-300"
      >
        {/* Text Fields */}
        {["name", "email"].map((field) => (
          <div key={field}>
            <label
              htmlFor={field}
              className="block text-gray-700 dark:text-gray-300 font-medium mb-2 capitalize"
            >
              {field}
            </label>
            <input
              type={field === "email" ? "email" : "text"}
              id={field}
              name={field}
              value={formData[field]}
              onChange={onChange}
              placeholder={`Enter ${field}`}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 
                         bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100
                         focus:outline-none focus:ring-2 focus:ring-teal-400 dark:focus:ring-teal-600 
                         transition-colors duration-200"
            />
          </div>
        ))}

        {/* Select Fields */}
        {["role", "status"].map((field) => (
          <div key={field}>
            <label
              htmlFor={field}
              className="block text-gray-700 dark:text-gray-300 font-medium mb-2 capitalize"
            >
              {field}
            </label>
            <select
              id={field}
              name={field}
              value={formData[field]}
              onChange={onChange}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3
             bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100
             focus:outline-none focus:ring-2 focus:ring-teal-400 
             focus:border-teal-400
             transition-colors duration-200"
            >
              {field === "role" ? (
                <>
                  <option>Admin</option>
                  <option>User</option>
                  <option>Teacher</option>
                </>
              ) : (
                <>
                  <option>Active</option>
                  <option>Inactive</option>
                </>
              )}
            </select>
          </div>
        ))}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-end gap-4 mt-6">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="px-6 py-3 bg-gray-400 text-white rounded-xl hover:bg-gray-500 transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-3 bg-teal-700 text-white rounded-xl hover:bg-teal-900 disabled:opacity-50 transition-colors duration-200"
          >
            {isSubmitting ? "Saving..." : buttonText}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;
