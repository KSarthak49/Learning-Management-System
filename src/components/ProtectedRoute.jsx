import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth(); // <--- Get loading state

  // 1. IF LOADING: Do nothing (or show spinner). Don't redirect yet!
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  // 2. IF DONE LOADING AND NO USER: Redirect to Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. OPTIONAL: Check Role
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />; // Or unauthorized page
  }

  // 4. IF ALL GOOD: Render the page
  return children;
};

export default ProtectedRoute;