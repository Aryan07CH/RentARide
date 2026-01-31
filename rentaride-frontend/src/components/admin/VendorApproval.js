// ==================== src/components/admin/VendorApproval.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Table, Badge, Button, Alert, Card, ButtonGroup, Modal, Row, Col } from 'react-bootstrap';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { VERIFICATION_STATUS } from '../../utils/constants';
import { formatCurrency } from '../../utils/validators';

const VendorApproval = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [vendorVehicles, setVendorVehicles] = useState([]);
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [loadingVehicles, setLoadingVehicles] = useState(false);

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/admin/vendors');
      setVendors(response.data.data);
    } catch (err) {
      setError('Failed to fetch vendors');
    } finally {
      setLoading(false);
    }
  };

  const fetchVendorVehicles = async (vendorId) => {
    try {
      setLoadingVehicles(true);
      const response = await axiosInstance.get(`/admin/vendors/${vendorId}/vehicles`);
      setVendorVehicles(response.data.data || []);
    } catch (err) {
      console.error('Failed to fetch vendor vehicles:', err);
      setVendorVehicles([]);
    } finally {
      setLoadingVehicles(false);
    }
  };

  const handleViewVendor = async (vendor) => {
    setSelectedVendor(vendor);
    setShowVendorModal(true);
    await fetchVendorVehicles(vendor.vendorId);
  };

  const handleCloseModal = () => {
    setShowVendorModal(false);
    setSelectedVendor(null);
    setVendorVehicles([]);
  };

  const handleUpdateStatus = async (vendorId, status) => {
    const confirmMessage = `Are you sure you want to ${status.toLowerCase()} this vendor?`;
    if (!window.confirm(confirmMessage)) return;

    try {
      await axiosInstance.put(`/admin/vendors/${vendorId}/verify`, {
        verificationStatus: status
      });
      alert(`Vendor ${status.toLowerCase()} successfully`);
      fetchVendors();
      if (selectedVendor?.vendorId === vendorId) {
        const updatedVendor = { ...selectedVendor, verificationStatus: status };
        setSelectedVendor(updatedVendor);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update vendor status');
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      PENDING: 'warning',
      APPROVED: 'success',
      REJECTED: 'danger',
      BLOCKED: 'dark'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  const getVehicleStatusBadge = (status) => {
    const variants = {
      PENDING: 'warning',
      APPROVED: 'success',
      REJECTED: 'danger'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  const filteredVendors = filter === 'ALL' 
    ? vendors 
    : vendors.filter(v => v.verificationStatus === filter);

  if (loading) return <Loader message="Loading vendors..." />;

  return (
    <Container>
      <h2 className="mb-4 fw-bold">Vendor Management</h2>

      <Card className="border-0 shadow-sm mb-4">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Filter Vendors:</h5>
            <ButtonGroup>
              <Button 
                variant={filter === 'ALL' ? 'primary' : 'outline-primary'}
                onClick={() => setFilter('ALL')}
              >
                All ({vendors.length})
              </Button>
              <Button 
                variant={filter === 'PENDING' ? 'warning' : 'outline-warning'}
                onClick={() => setFilter('PENDING')}
              >
                Pending ({vendors.filter(v => v.verificationStatus === 'PENDING').length})
              </Button>
              <Button 
                variant={filter === 'APPROVED' ? 'success' : 'outline-success'}
                onClick={() => setFilter('APPROVED')}
              >
                Approved ({vendors.filter(v => v.verificationStatus === 'APPROVED').length})
              </Button>
            </ButtonGroup>
          </div>
        </Card.Body>
      </Card>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}

      {filteredVendors.length === 0 && !loading && (
        <Alert variant="info">No vendors found.</Alert>
      )}

      {filteredVendors.length > 0 && (
        <Card className="border-0 shadow-sm">
          <Card.Body className="p-0">
            <Table responsive hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th>Vendor ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Aadhaar</th>
                  <th>PAN</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVendors.map((vendor) => (
                  <tr key={vendor.vendorId}>
                    <td>#{vendor.vendorId}</td>
                    <td>{vendor.name}</td>
                    <td>{vendor.email}</td>
                    <td>
                      {vendor.aadhaarNumber ? (
                        <span className="badge bg-secondary">Provided</span>
                      ) : (
                        <span className="text-muted">-</span>
                      )}
                    </td>
                    <td>
                      {vendor.panNumber ? (
                        <span className="badge bg-secondary">Provided</span>
                      ) : (
                        <span className="text-muted">-</span>
                      )}
                    </td>
                    <td>{getStatusBadge(vendor.verificationStatus)}</td>
                    <td>
                      <div className="d-flex gap-1">
                        <Button 
                          size="sm" 
                          variant="info"
                          onClick={() => handleViewVendor(vendor)}
                        >
                          View Details
                        </Button>
                        {vendor.verificationStatus === 'PENDING' && (
                          <>
                            <Button 
                              size="sm" 
                              variant="success"
                              onClick={() => handleUpdateStatus(vendor.vendorId, 'APPROVED')}
                            >
                              Approve
                            </Button>
                            <Button 
                              size="sm" 
                              variant="danger"
                              onClick={() => handleUpdateStatus(vendor.vendorId, 'REJECTED')}
                            >
                              Reject
                            </Button>
                          </>
                        )}
                        {vendor.verificationStatus === 'APPROVED' && (
                          <Button 
                            size="sm" 
                            variant="dark"
                            onClick={() => handleUpdateStatus(vendor.vendorId, 'BLOCKED')}
                          >
                            Block
                          </Button>
                        )}
                        {vendor.verificationStatus === 'BLOCKED' && (
                          <Button 
                            size="sm" 
                            variant="success"
                            onClick={() => handleUpdateStatus(vendor.vendorId, 'APPROVED')}
                          >
                            Unblock
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}

      {/* Vendor Details Modal */}
      <Modal show={showVendorModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Vendor Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedVendor && (
            <>
              <Card className="mb-4">
                <Card.Body>
                  <h5 className="mb-3">Personal Information</h5>
                  <Row>
                    <Col md={6}>
                      <div className="mb-3">
                        <small className="text-muted">Vendor ID</small>
                        <div className="fw-bold">#{selectedVendor.vendorId}</div>
                      </div>
                      <div className="mb-3">
                        <small className="text-muted">Name</small>
                        <div className="fw-bold">{selectedVendor.name}</div>
                      </div>
                      <div className="mb-3">
                        <small className="text-muted">Email</small>
                        <div>{selectedVendor.email}</div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-3">
                        <small className="text-muted">Aadhaar Number</small>
                        <div>{selectedVendor.aadhaarNumber || '-'}</div>
                      </div>
                      <div className="mb-3">
                        <small className="text-muted">PAN Number</small>
                        <div>{selectedVendor.panNumber || '-'}</div>
                      </div>
                      <div className="mb-3">
                        <small className="text-muted">Verification Status</small>
                        <div>{getStatusBadge(selectedVendor.verificationStatus)}</div>
                      </div>
                    </Col>
                  </Row>

                  <div className="d-flex gap-2 mt-3">
                    {selectedVendor.verificationStatus === 'PENDING' && (
                      <>
                        <Button 
                          variant="success"
                          onClick={() => handleUpdateStatus(selectedVendor.vendorId, 'APPROVED')}
                        >
                          Approve Vendor
                        </Button>
                        <Button 
                          variant="danger"
                          onClick={() => handleUpdateStatus(selectedVendor.vendorId, 'REJECTED')}
                        >
                          Reject Vendor
                        </Button>
                      </>
                    )}
                    {selectedVendor.verificationStatus === 'APPROVED' && (
                      <Button 
                        variant="dark"
                        onClick={() => handleUpdateStatus(selectedVendor.vendorId, 'BLOCKED')}
                      >
                        Block Vendor
                      </Button>
                    )}
                    {selectedVendor.verificationStatus === 'BLOCKED' && (
                      <Button 
                        variant="success"
                        onClick={() => handleUpdateStatus(selectedVendor.vendorId, 'APPROVED')}
                      >
                        Unblock Vendor
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>

              <Card>
                <Card.Body>
                  <h5 className="mb-3">Registered Vehicles ({vendorVehicles.length})</h5>
                  
                  {loadingVehicles && (
                    <div className="text-center py-4">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  )}

                  {!loadingVehicles && vendorVehicles.length === 0 && (
                    <Alert variant="info">This vendor has not registered any vehicles yet.</Alert>
                  )}

                  {!loadingVehicles && vendorVehicles.length > 0 && (
                    <Table responsive hover>
                      <thead className="bg-light">
                        <tr>
                          <th>ID</th>
                          <th>Model</th>
                          <th>Type</th>
                          <th>Registration</th>
                          <th>Price/Day</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vendorVehicles.map((vehicle) => (
                          <tr key={vehicle.vehicleId}>
                            <td>#{vehicle.vehicleId}</td>
                            <td>{vehicle.model}</td>
                            <td>
                              <Badge bg={vehicle.type === 'CAR' ? 'primary' : 'info'}>
                                {vehicle.type}
                              </Badge>
                            </td>
                            <td>{vehicle.registrationNumber || '-'}</td>
                            <td className="text-primary fw-bold">{formatCurrency(vehicle.pricePerDay)}</td>
                            <td>{getVehicleStatusBadge(vehicle.approvalStatus)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  )}
                </Card.Body>
              </Card>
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

export default VendorApproval;