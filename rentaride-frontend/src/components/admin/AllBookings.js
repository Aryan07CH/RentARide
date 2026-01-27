
// ==================== src/components/admin/AllBookings.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Table, Badge, Alert, Card } from 'react-bootstrap';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { formatDate, formatCurrency } from '../../utils/validators';

const AllBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/admin/bookings');
      setBookings(response.data.data);
    } catch (err) {
      setError('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const getBookingStatusBadge = (status) => {
    const variants = {
      BOOKED: 'success',
      CANCELLED: 'danger'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  if (loading) return <Loader message="Loading bookings..." />;

  return (
    <Container>
      <h2 className="mb-4 fw-bold">All Bookings</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      {bookings.length === 0 && !loading && (
        <Alert variant="info">No bookings found.</Alert>
      )}

      {bookings.length > 0 && (
        <>
          <Card className="border-0 shadow-sm mb-3">
            <Card.Body>
              <h5 className="mb-0">Total Bookings: {bookings.length}</h5>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm">
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead className="bg-light">
                  <tr>
                    <th>Booking ID</th>
                    <th>Customer</th>
                    <th>Vehicle</th>
                    <th>Duration</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.bookingId}>
                      <td>#{booking.bookingId}</td>
                      <td>{booking.customerName}</td>
                      <td>
                        <div>
                          <strong>{booking.vehicleModel}</strong>
                          <br />
                          <Badge bg="info" className="mt-1">{booking.vehicleType}</Badge>
                        </div>
                      </td>
                      <td>
                        <div className="small">
                          {formatDate(booking.startDate)}
                          <br />
                          to {formatDate(booking.endDate)}
                        </div>
                      </td>
                      <td className="fw-bold text-primary">{formatCurrency(booking.totalAmount)}</td>
                      <td>{getBookingStatusBadge(booking.bookingStatus)}</td>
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

export default AllBookings;