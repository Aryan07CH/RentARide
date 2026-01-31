// ==================== src/components/customer/PaymentHistory.js ====================
import React, { useEffect, useState } from 'react';
import { Container, Table, Badge, Alert, Card } from 'react-bootstrap';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { formatCurrency, formatDate } from '../../utils/validators';

const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await axiosInstance.get('/customer/payments/history');
      setPayments(response.data.data || []);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch payment history');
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

  if (loading) {
    return <Loader message="Loading payment history..." />;
  }

  return (
    <Container className="mt-3">
      <h2 className="mb-4 fw-bold">Payment History</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      {!error && payments.length === 0 && (
        <Alert variant="info">No payment history available.</Alert>
      )}

      {payments.length > 0 && (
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
                    <td className="fw-bold text-primary">
                      {formatCurrency(payment.amount)}
                    </td>
                    <td>
                      <Badge bg="info">{payment.paymentMode}</Badge>
                    </td>
                    <td>{getPaymentStatusBadge(payment.paymentStatus)}</td>
                    <td>{formatDate(payment.paymentDate)}</td>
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

export default PaymentHistory;
