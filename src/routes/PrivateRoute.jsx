import React from "react";
import useAuth from "../hooks/useAuth";
import { Navigate, useLocation } from "react-router";
import LoadingSpinner from "../components/LoadingSpinner";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Handle the loading state
  if (loading) {
    console.log("PrivateRoute: Auth state is loading. Showing spinner.");
    return <LoadingSpinner />;
  }

  // Handle the auth state
  if (user) {
    console.log(
      "PrivateRoute: User is logged in. Rendering the requested page."
    );
    return children;
  }

  console.log("PrivateRoute: No user found. Redirecting to login.");

  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default PrivateRoute;
