// ==================== src/components/admin/AdminDashboard.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { getUser } from '../../utils/auth';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const user = getUser();
  const [stats, setStats] = useState({
    pendingVendors: 0,
    pendingVehicles: 0,
    totalUsers: 0,
    totalBookings: 0,
    totalPayments: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      
      const [vendorsRes, vehiclesRes, usersRes, bookingsRes, paymentsRes] = await Promise.all([
        axiosInstance.get('/admin/vendors/pending'),
        axiosInstance.get('/admin/vehicles/pending'),
        axiosInstance.get('/admin/users'),
        axiosInstance.get('/admin/bookings'),
        axiosInstance.get('/admin/payments')
      ]);
      
      setStats({
        pendingVendors: vendorsRes.data.data.length,
        pendingVehicles: vehiclesRes.data.data.length,
        totalUsers: usersRes.data.data.length,
        totalBookings: bookingsRes.data.data.length,
        totalPayments: paymentsRes.data.data.length

      });
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader message="Loading dashboard..." />;

  return (
    <Container>
      <h2 className="mb-4 fw-bold">Admin Dashboard</h2>
      <p className="text-muted mb-4">Welcome, {user?.name}! Manage the RentARide platform from here.</p>

      <Row className="g-4 mb-4">
        <Col md={6} lg={4}>
          <Card className="h-100 border-0 shadow-sm hover-card bg-warning text-white">
            <Card.Body className="text-center p-4">
              <i className="bi bi-person-check" style={{ fontSize: '3rem' }}></i>
              <h2 className="mt-3 fw-bold">{stats.pendingVendors}</h2>
              <p className="mb-3">Pending Vendor Approvals</p>
              <Button 
                variant="light" 
                onClick={() => navigate('/admin/vendors')}
              >
                Review Vendors
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={4}>
          <Card className="h-100 border-0 shadow-sm hover-card bg-info text-white">
            <Card.Body className="text-center p-4">
              <i className="bi bi-car-front-fill" style={{ fontSize: '3rem' }}></i>
              <h2 className="mt-3 fw-bold">{stats.pendingVehicles}</h2>
              <p className="mb-3">Pending Vehicle Approvals</p>
              <Button 
                variant="light" 
                onClick={() => navigate('/admin/vehicles')}
              >
                Review Vehicles
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={4}>
          <Card className="h-100 border-0 shadow-sm hover-card bg-primary text-white">
            <Card.Body className="text-center p-4">
              <i className="bi bi-people-fill" style={{ fontSize: '3rem' }}></i>
              <h2 className="mt-3 fw-bold">{stats.totalUsers}</h2>
              <p className="mb-3">Total Users</p>
              <Button 
                variant="light" 
                onClick={() => navigate('/admin/users')}
              >
                Manage Users
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={4}>
          <Card className="h-100 border-0 shadow-sm hover-card bg-success text-white">
            <Card.Body className="text-center p-4">
              <i className="bi bi-calendar-check-fill" style={{ fontSize: '3rem' }}></i>
              <h2 className="mt-3 fw-bold">{stats.totalBookings}</h2>
              <p className="mb-3">Total Bookings</p>
              <Button 
                variant="light" 
                onClick={() => navigate('/admin/bookings')}
              >
                View Bookings
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={4}>
          <Card className="h-100 border-0 shadow-sm hover-card bg-secondary text-white">
            <Card.Body className="text-center p-4">
              <i className="bi bi-credit-card-fill" style={{ fontSize: '3rem' }}></i>
              <h2 className="mt-3 fw-bold">{stats.totalPayments}</h2>
              <p className="mb-3">Total Payments</p>
              <Button 
                variant="light" 
                onClick={() => navigate('/admin/payments')}
              >
                View Payments
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={4}>
          <Card className="h-100 border-0 shadow-sm hover-card">
            <Card.Body className="text-center p-4">
              <i className="bi bi-gear-fill text-muted" style={{ fontSize: '3rem' }}></i>
              <h5 className="mt-3 card-title">System Settings</h5>
              <p className="text-muted mb-3">Manage platform configuration</p>
              <Button variant="outline-secondary" disabled>
                Coming Soon
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="border-0 shadow-sm">
        <Card.Body className="p-4">
          <h4 className="mb-3">System Overview</h4>
          <Row>
            <Col md={3} className="text-center mb-3">
              <h3 className="text-primary mb-0">{stats.pendingVendors + stats.pendingVehicles}</h3>
              <small className="text-muted">Pending Approvals</small>
            </Col>
            <Col md={3} className="text-center mb-3">
              <h3 className="text-success mb-0">{stats.totalBookings}</h3>
              <small className="text-muted">Active Bookings</small>
            </Col>
            <Col md={3} className="text-center mb-3">
              <h3 className="text-info mb-0">{stats.totalUsers}</h3>
              <small className="text-muted">Registered Users</small>
            </Col>
            <Col md={3} className="text-center mb-3">
              <h3 className="text-warning mb-0">{stats.totalPayments}</h3>
              <small className="text-muted">Total Transactions</small>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AdminDashboard;
