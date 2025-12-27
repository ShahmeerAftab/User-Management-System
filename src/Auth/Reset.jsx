import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const accessToken = urlParams.get("access_token");

    if (accessToken) {
      supabase.auth.setSession({ access_token: accessToken });
    }
  }, []);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    console.log(data);
    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Password reset successfully!");
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-800 px-4">
      <form
        onSubmit={handleReset}
        className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md transition-colors"
      >
        <h2 className="text-3xl font-bold mb-8 text-center text-teal-600">
          Reset Password
        </h2>

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full p-4 mb-4 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-300 transition"
          required
        />

        <button
          type="submit"
          className="w-full bg-teal-600 text-white p-4 rounded-lg hover:bg-teal-700 transition font-semibold shadow-md"
          disabled={loading}
        >
          {loading ? "Resetting..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;
