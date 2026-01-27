// ==================== src/components/vendor/VendorDashboard.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosConfig';
import { getUser } from '../../utils/auth';
import Loader from '../common/Loader';

const VendorDashboard = () => {
  const navigate = useNavigate();
  const user = getUser();
  const [vendorStatus, setVendorStatus] = useState(null);
  const [stats, setStats] = useState({ vehicles: 0, bookings: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVendorData();
  }, []);

  const fetchVendorData = async () => {
    try {
      setLoading(true);
      
      // Fetch vendor details to get status
      const vendorsResponse = await axiosInstance.get('/admin/vendors');
      const currentVendor = vendorsResponse.data.data.find(v => v.email === user.email);
      setVendorStatus(currentVendor?.verificationStatus);
      
      // Fetch vehicles count
      const vehiclesResponse = await axiosInstance.get('/vendor/vehicles');
      const vehiclesCount = vehiclesResponse.data.data.length;
      
      // Fetch bookings count
      const bookingsResponse = await axiosInstance.get('/vendor/bookings');
      const bookingsCount = bookingsResponse.data.data.length;
      
      setStats({ vehicles: vehiclesCount, bookings: bookingsCount });
    } catch (err) {
      console.error('Error fetching vendor data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = () => {
    const variants = {
      PENDING: { bg: 'warning', text: 'Pending Approval' },
      APPROVED: { bg: 'success', text: 'Approved' },
      REJECTED: { bg: 'danger', text: 'Rejected' },
      BLOCKED: { bg: 'dark', text: 'Blocked' }
    };
    const status = variants[vendorStatus] || { bg: 'secondary', text: 'Unknown' };
    return <Badge bg={status.bg} className="fs-6">{status.text}</Badge>;
  };

  if (loading) return <Loader message="Loading dashboard..." />;

  return (
    <Container>
      <div className="mb-4">
        <h2 className="fw-bold">Welcome, {user?.name}!</h2>
        <div className="d-flex align-items-center gap-2 mt-2">
          <span className="text-muted">Vendor Status:</span>
          {getStatusBadge()}
        </div>
      </div>

      {vendorStatus === 'PENDING' && (
        <Alert variant="warning">
          <Alert.Heading>Verification Pending</Alert.Heading>
          Your vendor account is awaiting admin approval. You'll be able to add vehicles once your account is approved.
        </Alert>
      )}

      {vendorStatus === 'REJECTED' && (
        <Alert variant="danger">
          <Alert.Heading>Account Rejected</Alert.Heading>
          Your vendor account has been rejected by the admin. Please contact support for more information.
        </Alert>
      )}

      {vendorStatus === 'BLOCKED' && (
        <Alert variant="dark">
          <Alert.Heading>Account Blocked</Alert.Heading>
          Your vendor account has been blocked. Please contact support.
        </Alert>
      )}

      <Row className="g-4 mb-4">
        <Col md={6} lg={4}>
          <Card className="h-100 border-0 shadow-sm hover-card">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-car-front" style={{ fontSize: '3rem', color: '#4A90E2' }}></i>
              </div>
              <h3 className="fw-bold text-primary">{stats.vehicles}</h3>
              <p className="text-muted mb-3">Total Vehicles</p>
              <Button 
                variant="primary" 
                onClick={() => navigate('/vendor/vehicles')}
                disabled={vendorStatus !== 'APPROVED'}
              >
                View Vehicles
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={4}>
          <Card className="h-100 border-0 shadow-sm hover-card">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-calendar-check" style={{ fontSize: '3rem', color: '#28A745' }}></i>
              </div>
              <h3 className="fw-bold text-success">{stats.bookings}</h3>
              <p className="text-muted mb-3">Total Bookings</p>
              <Button 
                variant="success" 
                onClick={() => navigate('/vendor/bookings')}
              >
                View Bookings
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={4}>
          <Card className="h-100 border-0 shadow-sm hover-card">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-plus-circle" style={{ fontSize: '3rem', color: '#FFC107' }}></i>
              </div>
              <h5 className="card-title">Add New Vehicle</h5>
              <p className="text-muted mb-3">List a new vehicle for rent</p>
              <Button 
                variant="warning" 
                onClick={() => navigate('/vendor/add-vehicle')}
                disabled={vendorStatus !== 'APPROVED'}
              >
                Add Vehicle
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {vendorStatus === 'APPROVED' && (
        <Card className="border-0 shadow-sm bg-primary text-white">
          <Card.Body className="p-4">
            <h4 className="mb-3">Quick Tips</h4>
            <Row>
              <Col md={4}>
                <h6>✓ Keep vehicles updated</h6>
                <small>Ensure your vehicle details are accurate</small>
              </Col>
              <Col md={4}>
                <h6>✓ Manage availability</h6>
                <small>Toggle availability to prevent bookings</small>
              </Col>
              <Col md={4}>
                <h6>✓ Track bookings</h6>
                <small>Monitor all bookings for your vehicles</small>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default VendorDashboard;
