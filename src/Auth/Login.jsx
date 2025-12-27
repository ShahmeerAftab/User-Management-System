import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

     console.log(data);
     

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      navigate("/"); // redirect to dashboard
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-800 px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md transition-colors"
      >
        <h2 className="text-3xl font-bold mb-8 text-center text-teal-600">
          Login
        </h2>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full p-4 mb-5 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-300 transition"
          required
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full p-4 mb-5 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-300 transition"
          required
        />

        <button
          type="submit"
          className="w-full bg-teal-600 text-white p-4 rounded-lg hover:bg-teal-700 transition font-semibold shadow-md"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Links */}
        <p className="mt-6 text-sm text-center text-gray-700">
          Don't have an account?{" "}
          <span
            className="text-teal-600 hover:underline cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>

        <p className="mt-3 text-sm text-center text-gray-700">
          <span
            className="text-teal-600 hover:underline cursor-pointer"
            onClick={() => navigate("/forgot")}
          >
            Forgot Password?
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
