import React from "react";
import useAuth from "../hooks/useAuth";
import LoadingSpinner from "../components/LoadingSpinner";
import { Navigate } from "react-router";

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (user) {
    console.log("PublicRoute: User is logged in. Redirecting to /.");
    return <Navigate to="/" />;
  }

  console.log("PublicRoute: No user found. Rendering the public page.");

  return children;
};

export default PublicRoute;
