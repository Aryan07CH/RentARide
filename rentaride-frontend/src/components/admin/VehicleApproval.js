// ==================== src/components/admin/VehicleApproval.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Alert } from 'react-bootstrap';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { formatCurrency } from '../../utils/validators';

const VehicleApproval = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/admin/vehicles/pending');
      setVehicles(response.data.data);
    } catch (err) {
      setError('Failed to fetch pending vehicles');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (vehicleId) => {
    if (!window.confirm('Are you sure you want to approve this vehicle?')) return;

    try {
      await axiosInstance.put(`/admin/vehicles/${vehicleId}/approve`);
      alert('Vehicle approved successfully');
      fetchVehicles();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to approve vehicle');
    }
  };

  const handleReject = async (vehicleId) => {
    if (!window.confirm('Are you sure you want to reject this vehicle?')) return;

    try {
      await axiosInstance.put(`/admin/vehicles/${vehicleId}/reject`);
      alert('Vehicle rejected');
      fetchVehicles();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reject vehicle');
    }
  };

  if (loading) return <Loader message="Loading vehicles..." />;

  return (
    <Container>
      <h2 className="mb-4 fw-bold">Vehicle Approval</h2>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}

      {vehicles.length === 0 && !loading && (
        <Alert variant="info">No pending vehicles for approval.</Alert>
      )}

      <Row className="g-4">
        {vehicles.map(vehicle => (
          <Col key={vehicle.vehicleId} md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h5 className="card-title mb-0">{vehicle.model}</h5>
                  <Badge bg={vehicle.type === 'CAR' ? 'primary' : 'info'}>
                    {vehicle.type}
                  </Badge>
                </div>

                <div className="mb-3">
                  <div className="mb-2">
                    <small className="text-muted">Vehicle ID:</small>
                    <div className="fw-bold">#{vehicle.vehicleId}</div>
                  </div>
                  <div className="mb-2">
                    <small className="text-muted">Vendor:</small>
                    <div>{vehicle.vendorName}</div>
                  </div>
                  <div className="mb-2">
                    <small className="text-muted">Price per day:</small>
                    <div className="text-primary fw-bold">{formatCurrency(vehicle.pricePerDay)}</div>
                  </div>
                  <div className="mb-2">
                    <small className="text-muted">Pickup Point:</small>
                    <div className="small">{vehicle.pickupPointName}</div>
                  </div>
                  <div>
                    <small className="text-muted">Status:</small>
                    <div><Badge bg="warning">PENDING</Badge></div>
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <Button 
                    variant="success" 
                    onClick={() => handleApprove(vehicle.vehicleId)}
                  >
                    Approve Vehicle
                  </Button>
                  <Button 
                    variant="outline-danger" 
                    onClick={() => handleReject(vehicle.vehicleId)}
                  >
                    Reject Vehicle
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default VehicleApproval;
