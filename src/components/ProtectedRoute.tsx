import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
  // We can specify a required role for the route, e.g., 'admin'
  requiredRole?: "admin" | "user";
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ requiredRole }) => {
  const { user, token } = useAuth();

  // If there's no token, the user is not authenticated. Redirect to login.
  if (!token) {
    return <Navigate to="/login" />;
  }

  // If a specific role is required, check if the user's role matches.
  // If not, redirect to a different page (e.g., home or a 403 forbidden page)
  if (requiredRole && user?.role !== requiredRole) {
    // You could create a dedicated "403 Forbidden" page here
    return <Navigate to="/" />;
  }

  // If the user is authenticated and has the required role, render the nested content.
  return <Outlet />;
};

export default ProtectedRoute;
