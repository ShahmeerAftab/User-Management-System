// ForgotPassword.jsx (Professional Palette + Supabase Auth)
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleForgot = async (e) => {
    e.preventDefault();
    setLoading(true);

  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
  redirectTo: "http://localhost:5175/reset",
});

 console.log(data);
 



    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Check your email for reset link!");
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-800 px-4">
      <form
        onSubmit={handleForgot}
        className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md transition-colors"
      >
        <h2 className="text-3xl font-bold mb-8 text-center text-teal-600">
          Forgot Password
        </h2>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full p-4 mb-6 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-300 transition"
          required
        />

        <button
          type="submit"
          className="w-full bg-teal-600 text-white p-4 rounded-lg hover:bg-teal-700 transition font-semibold shadow-md"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>

        <p className="mt-6 text-sm text-center text-gray-700">
          Remembered your password?{" "}
          <span
            className="text-teal-600 hover:underline cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default ForgotPassword;
