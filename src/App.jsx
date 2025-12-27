// App.jsx
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { supabase } from "./supabaseClient";

// Pages
import Layout from "./Component/Layout";
import DashboardPage from "./Pages/Dashboard";
import UsersPage from "./Pages/Users";
import AddUser from "./Pages/AddUser";
import UserDetailPage from "./Pages/UserDetails";
import EditUserPage from "./Pages/EditUser";
import SettingsPage from "./Pages/SettingPage";
import RolePage from "./Pages/RolePage";

// Auth
import Login from "./Auth/Login";
import Signup from "./Auth/Signup";
import ResetPassword from "./Auth/Reset";
import ForgotPassword from "./Auth/Forgot";

const App = () => {

  // PrivateRoute component
  const PrivateRoute = ({ children }) => {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
      const checkUser = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ?? null);
        setLoading(false);
      };
      checkUser();

      // Auth state listener
      const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
      });

      return () => {
        listener.subscription.unsubscribe();
      };
    }, []);

    if (loading) return <p>Loading...</p>;
    return user ? children : <Navigate to="/login" />;
  };

  return (
    <>
      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/reset" element={<ResetPassword />} />
        <Route path="/forgot" element={<ForgotPassword />} />

        {/* Private Routes with Layout */}
        <Route
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route path="/" element={<DashboardPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/add" element={<AddUser />} />
          <Route path="/users/:id" element={<UserDetailPage />} />
          <Route path="/users/:id/edit" element={<EditUserPage />} />
          <Route path="/role" element={<RolePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
};

export default App;
