// ==================== src/components/common/Navbar.js ====================
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BSNavbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { getUser, clearAuth, isAuthenticated } from '../../utils/auth';

const Navbar = () => {
  const navigate = useNavigate();
  const user = getUser();
  const authenticated = isAuthenticated();

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  };

  const renderNavLinks = () => {
    if (!authenticated) {
      return (
        <>
          <Nav.Link as={Link} to="/login">Login</Nav.Link>
          <Nav.Link as={Link} to="/register">Register</Nav.Link>
        </>
      );
    }

    switch (user?.role) {
      case 'CUSTOMER':
        return (
          <>
            <Nav.Link as={Link} to="/customer">Dashboard</Nav.Link>
            <Nav.Link as={Link} to="/customer/search">Search Vehicles</Nav.Link>
            <Nav.Link as={Link} to="/customer/bookings">My Bookings</Nav.Link>
            <Nav.Link as={Link} to="/customer/payments">Payment History</Nav.Link>
            <NavDropdown title={user.name} align="end">
              <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
            </NavDropdown>
          </>
        );
      
      case 'VENDOR':
        return (
          <>
            <Nav.Link as={Link} to="/vendor">Dashboard</Nav.Link>
            <Nav.Link as={Link} to="/vendor/vehicles">My Vehicles</Nav.Link>
            <Nav.Link as={Link} to="/vendor/add-vehicle">Add Vehicle</Nav.Link>
            <Nav.Link as={Link} to="/vendor/bookings">Bookings</Nav.Link>
            <NavDropdown title={user.name} align="end">
              <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
            </NavDropdown>
          </>
        );
      
      case 'ADMIN':
        return (
          <>
            <Nav.Link as={Link} to="/admin">Dashboard</Nav.Link>
            <Nav.Link as={Link} to="/admin/vendors">Vendors</Nav.Link>
            <Nav.Link as={Link} to="/admin/vehicles">Vehicles</Nav.Link>
            <Nav.Link as={Link} to="/admin/users">Users</Nav.Link>
            <Nav.Link as={Link} to="/admin/bookings">Bookings</Nav.Link>
            <Nav.Link as={Link} to="/admin/payments">Payments</Nav.Link>
            <Nav.Link as={Link} to="/admin/cities">Cities</Nav.Link>
            <Nav.Link as={Link} to="/admin/pickup-points">Pickup Points</Nav.Link>
            <NavDropdown title={user.name} align="end">
              <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
            </NavDropdown>
          </>
        );
      
      default:
        return null;
    }
  };

  // Determine the home URL based on authentication and role
  const getHomeUrl = () => {
    if (!authenticated) {
      return '/login';
    }
    
    switch (user?.role) {
      case 'CUSTOMER':
        return '/customer';
      case 'VENDOR':
        return '/vendor';
      case 'ADMIN':
        return '/admin';
      default:
        return '/';
    }
  };

  return (
    <BSNavbar bg="white" expand="lg" className="shadow-sm">
      <Container>
        <BSNavbar.Brand as={Link} to={getHomeUrl()} className="fw-bold text-primary">
          🚗 RentARide
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {renderNavLinks()}
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;