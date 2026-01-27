
// ==================== src/components/admin/VendorApproval.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Table, Badge, Button, Alert, Card, ButtonGroup } from 'react-bootstrap';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { VERIFICATION_STATUS } from '../../utils/constants';

const VendorApproval = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');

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

  const handleUpdateStatus = async (vendorId, status) => {
    const confirmMessage = `Are you sure you want to ${status.toLowerCase()} this vendor?`;
    if (!window.confirm(confirmMessage)) return;

    try {
      await axiosInstance.put(`/admin/vendors/${vendorId}/verify`, {
        verificationStatus: status
      });
      alert(`Vendor ${status.toLowerCase()} successfully`);
      fetchVendors();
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
    </Container>
  );
};

export default VendorApproval;