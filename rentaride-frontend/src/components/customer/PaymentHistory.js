
// ==================== src/components/customer/PaymentHistory.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Table, Badge, Alert, Card } from 'react-bootstrap';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { formatCurrency, formatDate } from '../../utils/validators';

const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/customer/bookings');
      
      // Filter bookings that have payments
      const bookingsWithPayments = response.data.data.filter(booking => 
        booking.paymentStatus
      );
      
      // Fetch payment details for each booking
      const paymentsPromises = bookingsWithPayments.map(async (booking) => {
        try {
          const paymentResponse = await axiosInstance.get(`/customer/payments/booking/${booking.bookingId}`);
          return paymentResponse.data.data;
        } catch (err) {
          return null;
        }
      });
      
      const paymentsData = await Promise.all(paymentsPromises);
      setPayments(paymentsData.filter(p => p !== null));
    } catch (err) {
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

  if (loading) return <Loader message="Loading payment history..." />;

  return (
    <Container>
      <h2 className="mb-4 fw-bold">Payment History</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      {payments.length === 0 && !loading && (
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
      )}
    </Container>
  );
};

export default PaymentHistory;
