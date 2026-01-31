// ==================== src/components/admin/VehicleApproval.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Alert, Modal, ButtonGroup } from 'react-bootstrap';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { formatCurrency } from '../../utils/validators';

const VehicleApproval = () => {
  const [allVehicles, setAllVehicles] = useState([]);
  const [pendingVehicles, setPendingVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showVehicleModal, setShowVehicleModal] = useState(false);
  const [filter, setFilter] = useState('PENDING');

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Fetch pending vehicles
      const pendingResponse = await axiosInstance.get('/admin/vehicles/pending');
      const pending = pendingResponse.data.data || [];
      setPendingVehicles(pending);
      
      // Try to fetch all vehicles, but if it fails, just use pending
      try {
        const allResponse = await axiosInstance.get('/admin/vehicles');
        setAllVehicles(allResponse.data.data || []);
      } catch (err) {
        // If /admin/vehicles doesn't exist, use only pending
        console.log('All vehicles endpoint not available, using pending only');
        setAllVehicles(pending);
      }
    } catch (err) {
      console.error('Error fetching vehicles:', err);
      setError('Failed to fetch vehicles');
    } finally {
      setLoading(false);
    }
  };

  const handleViewVehicle = (vehicle) => {
    setSelectedVehicle(vehicle);
    setShowVehicleModal(true);
  };

  const handleCloseModal = () => {
    setShowVehicleModal(false);
    setSelectedVehicle(null);
  };

  // Helper function to get vehicle status (handles both 'status' and 'approvalStatus' fields)
  const getVehicleStatus = (vehicle) => {
    return vehicle.status || vehicle.approvalStatus;
  };

  const handleApprove = async (vehicleId) => {
    if (!window.confirm('Are you sure you want to approve this vehicle?')) return;

    try {
      await axiosInstance.put(`/admin/vehicles/${vehicleId}/approve`);
      alert('Vehicle approved successfully');
      fetchVehicles();
      if (selectedVehicle?.vehicleId === vehicleId) {
        setSelectedVehicle({ ...selectedVehicle, status: 'APPROVED', approvalStatus: 'APPROVED' });
      }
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
      if (selectedVehicle?.vehicleId === vehicleId) {
        setSelectedVehicle({ ...selectedVehicle, status: 'REJECTED', approvalStatus: 'REJECTED' });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reject vehicle');
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      PENDING: 'warning',
      APPROVED: 'success',
      REJECTED: 'danger'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  // Determine which vehicles to show based on filter
  const getFilteredVehicles = () => {
    if (filter === 'PENDING') {
      return pendingVehicles;
    } else if (filter === 'ALL') {
      return allVehicles;
    } else {
      // For APPROVED/REJECTED, filter from allVehicles if available
      return allVehicles.filter(v => getVehicleStatus(v) === filter);
    }
  };

  const filteredVehicles = getFilteredVehicles();

  // Calculate counts
  const pendingCount = pendingVehicles.length;
  const approvedCount = allVehicles.filter(v => getVehicleStatus(v) === 'APPROVED').length;
  const rejectedCount = allVehicles.filter(v => getVehicleStatus(v) === 'REJECTED').length;
  const totalCount = allVehicles.length;

  if (loading) return <Loader message="Loading vehicles..." />;

  return (
    <Container>
      <h2 className="mb-4 fw-bold">Vehicle Management</h2>

      <Card className="border-0 shadow-sm mb-4">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Filter Vehicles:</h5>
            <ButtonGroup>
              <Button 
                variant={filter === 'ALL' ? 'primary' : 'outline-primary'}
                onClick={() => setFilter('ALL')}
              >
                All ({totalCount})
              </Button>
              <Button 
                variant={filter === 'PENDING' ? 'warning' : 'outline-warning'}
                onClick={() => setFilter('PENDING')}
              >
                Pending ({pendingCount})
              </Button>
              <Button 
                variant={filter === 'APPROVED' ? 'success' : 'outline-success'}
                onClick={() => setFilter('APPROVED')}
              >
                Approved ({approvedCount})
              </Button>
              <Button 
                variant={filter === 'REJECTED' ? 'danger' : 'outline-danger'}
                onClick={() => setFilter('REJECTED')}
              >
                Rejected ({rejectedCount})
              </Button>
            </ButtonGroup>
          </div>
        </Card.Body>
      </Card>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}

      {filteredVehicles.length === 0 && !loading && (
        <Alert variant="info">No vehicles found.</Alert>
      )}

      <Row className="g-4">
        {filteredVehicles.map(vehicle => {
          const vehicleStatus = getVehicleStatus(vehicle);
          return (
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
                    {vehicle.registrationNumber && (
                      <div className="mb-2">
                        <small className="text-muted">Registration:</small>
                        <div className="fw-bold">{vehicle.registrationNumber}</div>
                      </div>
                    )}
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
                      <div>{getStatusBadge(vehicleStatus)}</div>
                    </div>
                  </div>

                  <div className="d-grid gap-2">
                    <Button 
                      variant="info" 
                      onClick={() => handleViewVehicle(vehicle)}
                    >
                      View Details
                    </Button>
                    {vehicleStatus === 'PENDING' && (
                      <>
                        <Button 
                          variant="success" 
                          onClick={() => handleApprove(vehicle.vehicleId)}
                        >
                          Approve
                        </Button>
                        <Button 
                          variant="danger" 
                          onClick={() => handleReject(vehicle.vehicleId)}
                        >
                          Reject
                        </Button>
                      </>
                    )}
                    {vehicleStatus === 'APPROVED' && (
                      <Button 
                        variant="outline-danger" 
                        onClick={() => handleReject(vehicle.vehicleId)}
                      >
                        Revoke Approval
                      </Button>
                    )}
                    {vehicleStatus === 'REJECTED' && (
                      <Button 
                        variant="success" 
                        onClick={() => handleApprove(vehicle.vehicleId)}
                      >
                        Approve
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Vehicle Details Modal */}
      <Modal show={showVehicleModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Vehicle Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedVehicle && (
            <>
              <Card className="mb-3">
                <Card.Body>
                  <Row>
                    <Col md={6}>
                      <h5 className="mb-3">Basic Information</h5>
                      <div className="mb-3">
                        <small className="text-muted">Vehicle ID</small>
                        <div className="fw-bold">#{selectedVehicle.vehicleId}</div>
                      </div>
                      <div className="mb-3">
                        <small className="text-muted">Model</small>
                        <div className="fw-bold">{selectedVehicle.model}</div>
                      </div>
                      <div className="mb-3">
                        <small className="text-muted">Type</small>
                        <div>
                          <Badge bg={selectedVehicle.type === 'CAR' ? 'primary' : 'info'}>
                            {selectedVehicle.type}
                          </Badge>
                        </div>
                      </div>
                      {selectedVehicle.registrationNumber && (
                        <div className="mb-3">
                          <small className="text-muted">Registration Number</small>
                          <div className="fw-bold">{selectedVehicle.registrationNumber}</div>
                        </div>
                      )}
                      <div className="mb-3">
                        <small className="text-muted">Approval Status</small>
                        <div>{getStatusBadge(getVehicleStatus(selectedVehicle))}</div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <h5 className="mb-3">Specifications</h5>
                      <div className="mb-3">
                        <small className="text-muted">Price Per Day</small>
                        <div className="fw-bold text-primary fs-5">{formatCurrency(selectedVehicle.pricePerDay)}</div>
                      </div>
                      {selectedVehicle.mileage && (
                        <div className="mb-3">
                          <small className="text-muted">Mileage</small>
                          <div>{selectedVehicle.mileage} km/l</div>
                        </div>
                      )}
                      {selectedVehicle.fuelType && (
                        <div className="mb-3">
                          <small className="text-muted">Fuel Type</small>
                          <div>{selectedVehicle.fuelType}</div>
                        </div>
                      )}
                      {selectedVehicle.numberOfSeats && (
                        <div className="mb-3">
                          <small className="text-muted">Number of Seats</small>
                          <div>{selectedVehicle.numberOfSeats}</div>
                        </div>
                      )}
                    </Col>
                  </Row>
                </Card.Body>
              </Card>

              <Card className="mb-3">
                <Card.Body>
                  <h5 className="mb-3">Vendor & Location</h5>
                  <Row>
                    <Col md={6}>
                      <div className="mb-3">
                        <small className="text-muted">Vendor Name</small>
                        <div className="fw-bold">{selectedVehicle.vendorName}</div>
                      </div>
                      {selectedVehicle.vendorId && (
                        <div className="mb-3">
                          <small className="text-muted">Vendor ID</small>
                          <div>#{selectedVehicle.vendorId}</div>
                        </div>
                      )}
                    </Col>
                    <Col md={6}>
                      {selectedVehicle.cityName && (
                        <div className="mb-3">
                          <small className="text-muted">City</small>
                          <div>{selectedVehicle.cityName}</div>
                        </div>
                      )}
                      <div className="mb-3">
                        <small className="text-muted">Pickup Point</small>
                        <div>{selectedVehicle.pickupPointName}</div>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>

              <div className="d-flex gap-2">
                {getVehicleStatus(selectedVehicle) === 'PENDING' && (
                  <>
                    <Button 
                      variant="success"
                      onClick={() => handleApprove(selectedVehicle.vehicleId)}
                    >
                      Approve Vehicle
                    </Button>
                    <Button 
                      variant="danger"
                      onClick={() => handleReject(selectedVehicle.vehicleId)}
                    >
                      Reject Vehicle
                    </Button>
                  </>
                )}
                {getVehicleStatus(selectedVehicle) === 'APPROVED' && (
                  <Button 
                    variant="danger"
                    onClick={() => handleReject(selectedVehicle.vehicleId)}
                  >
                    Revoke Approval
                  </Button>
                )}
                {getVehicleStatus(selectedVehicle) === 'REJECTED' && (
                  <Button 
                    variant="success"
                    onClick={() => handleApprove(selectedVehicle.vehicleId)}
                  >
                    Approve Vehicle
                  </Button>
                )}
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default VehicleApproval;