// ==================== src/App.js ====================
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Login from './auth/Login';
import Register from './auth/Register';
import ProtectedRoute from './auth/ProtectedRoute';
// import

// Customer Components
import CustomerDashboard from './components/customer/CustomerDashboard';
import VehicleSearch from './components/customer/VehicleSearch';
import MyBookings from './components/customer/MyBookings';
import PaymentHistory from './components/customer/PaymentHistory';

// Vendor Components
import VendorDashboard from './components/vendor/VendorDashboard';
import AddVehicle from './components/vendor/AddVehicle';
import MyVehicles from './components/vendor/MyVehicles';
import VendorBookings from './components/vendor/VendorBookings';

// Admin Components
import AdminDashboard from './components/admin/AdminDashboard';
import VendorApproval from './components/admin/VendorApproval';
import VehicleApproval from './components/admin/VehicleApproval';
import UserManagement from './components/admin/UserManagement';
import AllBookings from './components/admin/AllBookings';
import AllPayments from './components/admin/AllPayments';

import { getToken, getUserRole } from './utils/auth';
import LandingPage from './components/common/LandingPage';
import Cities from './components/admin/Cities';
import PickupPoints from './components/admin/PickupPoints';

function App() {
  const isAuthenticated = !!getToken();
  const userRole = getUserRole();

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1 bg-light py-4">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to={`/${userRole?.toLowerCase()}`} />} />
            <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to={`/${userRole?.toLowerCase()}`} />} />

            {/* Customer Routes */}
            <Route path="/customer" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><CustomerDashboard /></ProtectedRoute>} />
            <Route path="/customer/search" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><VehicleSearch /></ProtectedRoute>} />
            <Route path="/customer/bookings" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><MyBookings /></ProtectedRoute>} />
            <Route path="/customer/payments" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><PaymentHistory /></ProtectedRoute>} />

            {/* Vendor Routes */}
            <Route path="/vendor" element={<ProtectedRoute allowedRoles={['VENDOR']}><VendorDashboard /></ProtectedRoute>} />
            <Route path="/vendor/add-vehicle" element={<ProtectedRoute allowedRoles={['VENDOR']}><AddVehicle /></ProtectedRoute>} />
            <Route path="/vendor/vehicles" element={<ProtectedRoute allowedRoles={['VENDOR']}><MyVehicles /></ProtectedRoute>} />
            <Route path="/vendor/bookings" element={<ProtectedRoute allowedRoles={['VENDOR']}><VendorBookings /></ProtectedRoute>} />

            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/vendors" element={<ProtectedRoute allowedRoles={['ADMIN']}><VendorApproval /></ProtectedRoute>} />
            <Route path="/admin/vehicles" element={<ProtectedRoute allowedRoles={['ADMIN']}><VehicleApproval /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['ADMIN']}><UserManagement /></ProtectedRoute>} />
            <Route path="/admin/bookings" element={<ProtectedRoute allowedRoles={['ADMIN']}><AllBookings /></ProtectedRoute>} />
            <Route path="/admin/payments" element={<ProtectedRoute allowedRoles={['ADMIN']}><AllPayments /></ProtectedRoute>} />
            <Route path="/admin/cities" element={<ProtectedRoute allowedRoles={['ADMIN']}><Cities /></ProtectedRoute>} />
            <Route path="/admin/pickup-points" element={<ProtectedRoute allowedRoles={['ADMIN']}><PickupPoints /></ProtectedRoute>} />


            {/* Default Route */}
            {/* <Route path="/" element={
              isAuthenticated ? <Navigate to={`/${userRole?.toLowerCase()}`} /> : <Navigate to="/login" />
            } /> */}
            <Route path='/' element={<LandingPage/>}/>
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
