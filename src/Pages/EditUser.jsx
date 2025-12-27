import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import UseGet from "../Hook/UseGet";
import UsePut from "../Hook/UsePut";
import UserForm from "../Component/UserForm";

const EditUserPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, error } = UseGet(`http://localhost:5000/users/${id}`);
  const { update, isLoading: isUpdating } = UsePut();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "User",
    status: "Active",
  });

  useEffect(() => {
    if (data) {
      setFormData({
        name: data.name || "",
        email: data.email || "",
        role: data.role || "User",
        status: data.status || "Active",
      });
    }
  }, [data]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Name and Email are required");
      return;
    }

    try {
      await update(`http://localhost:5000/users/${id}`, {
        id: Number(id),
        ...formData,
      });
      alert("User updated successfully!");
      navigate(`/users/${id}`);
    } catch (err) {
      alert("Update failed: " + err.message);
    }
  };

  if (isLoading) return <p className="text-center mt-10 text-gray-600">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return <UserForm 
  formData={formData} 
  onChange={handleChange} 
  onSubmit={handleSubmit} 
  isSubmitting={isUpdating} 
  title="Edit User" 
  buttonText="Save Changes" 
/>

};

export default EditUserPage;
