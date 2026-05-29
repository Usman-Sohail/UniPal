import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const isAuthenticated = () => {
    const token = localStorage.getItem("token");
    return token ? true : false;
  };

  if (!isAuthenticated()) {
    console.log("Not authenticated, redirecting to login.");
    return <Navigate to="/login" replace />;
  }

  console.log("Authenticated, granting access.");
  return children;
};

export default PrivateRoute;
