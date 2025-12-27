import React from "react";
import UsersTableRow from "./UsersTableRow";

const UsersTable = ({ users = [] }) => {
  return (
    <div className="overflow-x-auto mt-6">
      <table className="w-full text-left bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700">
        <thead className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
          <tr>
            {["Name", "Email", "Role", "Status", "Actions"].map((col) => (
              <th key={col} className="p-4">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UsersTableRow key={user.id} user={user} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;
