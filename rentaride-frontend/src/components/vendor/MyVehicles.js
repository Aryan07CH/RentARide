// ==================== src/components/vendor/MyVehicles.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Alert, Modal, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { formatCurrency } from '../../utils/validators';

const MyVehicles = () => {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [editForm, setEditForm] = useState({
    model: '',
    pricePerDay: ''
  });

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/vendor/vehicles');
      setVehicles(response.data.data);
    } catch (err) {
      setError('Failed to fetch vehicles');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAvailability = async (vehicleId, currentAvailability) => {
    try {
      await axiosInstance.put(`/vendor/vehicles/${vehicleId}/availability?availability=${!currentAvailability}`);
      alert('Vehicle availability updated successfully');
      fetchVehicles();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update availability');
    }
  };

  const handleEditClick = (vehicle) => {
    setEditingVehicle(vehicle);
    setEditForm({
      model: vehicle.model,
      pricePerDay: vehicle.pricePerDay
    });
    setShowEditModal(true);
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdateVehicle = async () => {
    if (!editForm.model.trim() || !editForm.pricePerDay || parseFloat(editForm.pricePerDay) <= 0) {
      setError('Please provide valid vehicle details');
      return;
    }

    try {
      setLoading(true);
      const payload = {
        model: editForm.model.trim(),
        type: editingVehicle.type,
        pricePerDay: parseFloat(editForm.pricePerDay),
        pickupPointId: editingVehicle.pickupPointId
      };
      
      await axiosInstance.put(`/vendor/vehicles/${editingVehicle.vehicleId}`, payload);
      alert('Vehicle updated successfully');
      setShowEditModal(false);
      setEditingVehicle(null);
      fetchVehicles();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update vehicle');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      PENDING: 'warning',
      APPROVED: 'success'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  if (loading && vehicles.length === 0) return <Loader message="Loading vehicles..." />;

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">My Vehicles</h2>
        <Button variant="primary" onClick={() => navigate('/vendor/add-vehicle')}>
          Add New Vehicle
        </Button>
      </div>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}

      {vehicles.length === 0 && !loading && (
        <Alert variant="info">
          You haven't added any vehicles yet. Start by adding your first vehicle!
        </Alert>
      )}

      <Row className="g-4">
        {vehicles.map(vehicle => (
          <Col key={vehicle.vehicleId} md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h5 className="card-title mb-0">{vehicle.model}</h5>
                  <div className="d-flex flex-column gap-1">
                    {getStatusBadge(vehicle.status)}
                    <Badge bg={vehicle.type === 'CAR' ? 'primary' : 'info'}>
                      {vehicle.type}
                    </Badge>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Price per day:</span>
                    <strong className="text-primary">{formatCurrency(vehicle.pricePerDay)}</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Pickup Point:</span>
                    <span className="text-end small">{vehicle.pickupPointName}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted">Availability:</span>
                    <Badge bg={vehicle.availability ? 'success' : 'secondary'}>
                      {vehicle.availability ? 'Available' : 'Unavailable'}
                    </Badge>
                  </div>
                </div>

                {vehicle.status === 'APPROVED' && (
                  <div className="d-grid gap-2">
                    <Button 
                      variant="outline-primary" 
                      size="sm"
                      onClick={() => handleEditClick(vehicle)}
                    >
                      Edit Vehicle
                    </Button>
                    <Button 
                      variant={vehicle.availability ? 'outline-secondary' : 'outline-success'}
                      size="sm"
                      onClick={() => handleToggleAvailability(vehicle.vehicleId, vehicle.availability)}
                    >
                      {vehicle.availability ? 'Mark Unavailable' : 'Mark Available'}
                    </Button>
                  </div>
                )}

                {vehicle.status === 'PENDING' && (
                  <Alert variant="warning" className="mb-0 small">
                    Awaiting admin approval
                  </Alert>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Edit Vehicle Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Vehicle</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Vehicle Model</Form.Label>
              <Form.Control
                type="text"
                name="model"
                value={editForm.model}
                onChange={handleEditFormChange}
                placeholder="Enter vehicle model"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Price Per Day (₹)</Form.Label>
              <Form.Control
                type="number"
                name="pricePerDay"
                value={editForm.pricePerDay}
                onChange={handleEditFormChange}
                placeholder="Enter daily rental price"
                min="0"
                step="0.01"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpdateVehicle} disabled={loading}>
            {loading ? 'Updating...' : 'Update Vehicle'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default MyVehicles;
