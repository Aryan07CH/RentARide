
// ==================== src/components/admin/AllPayments.js ====================
import React, { useState, useEffect } from 'react';
import { Row,Col, Container, Table, Badge, Alert, Card } from 'react-bootstrap';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { formatDate, formatCurrency } from '../../utils/validators';


const AllPayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/admin/payments');
      setPayments(response.data.data);
    } catch (err) {
      setError('Failed to fetch payments');
    } finally {
      setLoading(false);
    }
  };

  const getPaymentStatusBadge = (status) => {
    const variants = {
      SUCCESS: 'success',
      FAILED: 'danger',
      PENDING: 'warning'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  const calculateStats = () => {
    const total = payments.reduce((sum, p) => p.paymentStatus === 'SUCCESS' ? sum + p.amount : sum, 0);
    const successful = payments.filter(p => p.paymentStatus === 'SUCCESS').length;
    const failed = payments.filter(p => p.paymentStatus === 'FAILED').length;
    return { total, successful, failed };
  };

  const stats = payments.length > 0 ? calculateStats() : { total: 0, successful: 0, failed: 0 };

  if (loading) return <Loader message="Loading payments..." />;

  return (
    <Container>
      <h2 className="mb-4 fw-bold">All Payments</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      {payments.length === 0 && !loading && (
        <Alert variant="info">No payments found.</Alert>
      )}

      {payments.length > 0 && (
        <>
          <Card className="border-0 shadow-sm mb-3">
            <Card.Body>
              <Row className="text-center">
                <Col md={3}>
                  <h4 className="text-success mb-0">{formatCurrency(stats.total)}</h4>
                  <small className="text-muted">Total Revenue</small>
                </Col>
                <Col md={3}>
                  <h4 className="mb-0">{payments.length}</h4>
                  <small className="text-muted">Total Transactions</small>
                </Col>
                <Col md={3}>
                  <h4 className="text-success mb-0">{stats.successful}</h4>
                  <small className="text-muted">Successful</small>
                </Col>
                <Col md={3}>
                  <h4 className="text-danger mb-0">{stats.failed}</h4>
                  <small className="text-muted">Failed</small>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm">
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead className="bg-light">
                  <tr>
                    <th>Payment ID</th>
                    <th>Booking ID</th>
                    <th>Amount</th>
                    <th>Payment Mode</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr key={payment.paymentId}>
                      <td>#{payment.paymentId}</td>
                      <td>#{payment.bookingId}</td>
                      <td className="fw-bold text-primary">{formatCurrency(payment.amount)}</td>
                      <td><Badge bg="info">{payment.paymentMode}</Badge></td>
                      <td>{getPaymentStatusBadge(payment.paymentStatus)}</td>
                      <td>{formatDate(payment.paymentDate)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </>
      )}
    </Container>
  );
};

export default AllPayments;