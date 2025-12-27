import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UsePost from "../Hook/UsePost";
import UserForm from "../Component/UserForm";

const AddUser = () => {
  const navigate = useNavigate();
  const { postData, isLoading } = UsePost(); // ✅ correct

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "User",
    status: "Active",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert("Name and Email are required");
      return;
    }

    try {
      await postData("http://localhost:5000/users", formData); // ✅ POST
      alert("User added successfully!");
      navigate("/users");
    } catch (err) {
      alert("Add user failed");
      console.error(err);
    }
  };

  return (
    <UserForm
      formData={formData}
      onChange={handleChange}
      onSubmit={handleSubmit}
      isSubmitting={isLoading}
      title="Add User"
      buttonText="Add User"
    />
  );
};

export default AddUser;
