
// ==================== src/components/admin/UserManagement.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Table, Badge, Button, Alert, Card, Form, Row, Col } from 'react-bootstrap';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/admin/users');
      setUsers(response.data.data);
    } catch (err) {
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleBlockUser = async (userId) => {
    if (!window.confirm('Are you sure you want to block this user?')) return;

    try {
      await axiosInstance.put(`/admin/users/${userId}/block`);
      alert('User blocked successfully');
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to block user');
    }
  };

  const handleUnblockUser = async (userId) => {
    if (!window.confirm('Are you sure you want to unblock this user?')) return;

    try {
      await axiosInstance.put(`/admin/users/${userId}/unblock`);
      alert('User unblocked successfully');
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to unblock user');
    }
  };

  const getRoleBadge = (role) => {
    const variants = {
      ADMIN: 'danger',
      VENDOR: 'warning',
      CUSTOMER: 'primary'
    };
    return <Badge bg={variants[role] || 'secondary'}>{role}</Badge>;
  };

  const getStatusBadge = (status) => {
    return <Badge bg={status === 'ACTIVE' ? 'success' : 'dark'}>{status}</Badge>;
  };

  const filteredUsers = filter === 'ALL' 
    ? users 
    : users.filter(u => u.role === filter);

  if (loading) return <Loader message="Loading users..." />;

  return (
    <Container>
      <h2 className="mb-4 fw-bold">User Management</h2>

      <Card className="border-0 shadow-sm mb-4">
        <Card.Body>
          <Row className="align-items-center">
            <Col md={6}>
              <h5 className="mb-0">Total Users: {users.length}</h5>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-0">
                <Form.Label className="mb-1 small">Filter by Role:</Form.Label>
                <Form.Select value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option value="ALL">All Users ({users.length})</option>
                  <option value="CUSTOMER">Customers ({users.filter(u => u.role === 'CUSTOMER').length})</option>
                  <option value="VENDOR">Vendors ({users.filter(u => u.role === 'VENDOR').length})</option>
                  <option value="ADMIN">Admins ({users.filter(u => u.role === 'ADMIN').length})</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}

      {filteredUsers.length === 0 && !loading && (
        <Alert variant="info">No users found.</Alert>
      )}

      {filteredUsers.length > 0 && (
        <Card className="border-0 shadow-sm">
          <Card.Body className="p-0">
            <Table responsive hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th>User ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.userId}>
                    <td>#{user.userId}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{getRoleBadge(user.role)}</td>
                    <td>{getStatusBadge(user.status)}</td>
                    <td>
                      {user.role !== 'ADMIN' && (
                        user.status === 'ACTIVE' ? (
                          <Button 
                            size="sm" 
                            variant="danger"
                            onClick={() => handleBlockUser(user.userId)}
                          >
                            Block
                          </Button>
                        ) : (
                          <Button 
                            size="sm" 
                            variant="success"
                            onClick={() => handleUnblockUser(user.userId)}
                          >
                            Unblock
                          </Button>
                        )
                      )}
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

export default UserManagement;
