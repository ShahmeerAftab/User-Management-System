const RoleBadge = ({ role }) => {
  const colors = {
    Admin: "bg-red-100 text-red-700",
    Editor: "bg-yellow-100 text-yellow-700",
    User: "bg-green-100 text-green-700",
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs ${
        colors[role] || "bg-gray-100 text-gray-700"
      }`}
    >
      {role}
    </span>
  );
};

export default RoleBadge;
