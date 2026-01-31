// ==================== src/auth/ProtectedRoute.js ====================
import React from 'react';
import { Navigate } from 'react-router-dom';
import { getToken, getUserRole, getUser, clearAuth } from '../utils/auth';
import { Alert, Container } from 'react-bootstrap';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = getToken();
  const userRole = getUserRole();
  const user = getUser();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Check if user is blocked
  if (user?.status === 'BLOCKED') {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Account Blocked</Alert.Heading>
          <p>Your account has been blocked by the administrator. You cannot perform any operations.</p>
          <p>Please contact support for assistance.</p>
          <hr />
          <div className="d-flex justify-content-end">
            <button 
              className="btn btn-outline-danger" 
              onClick={() => {
                clearAuth();
                window.location.href = '/login';
              }}
            >
              Logout
            </button>
          </div>
        </Alert>
      </Container>
    );
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
