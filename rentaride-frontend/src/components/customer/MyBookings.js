// ==================== src/components/customer/MyBookings.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Alert, Modal, Form } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { formatDate, formatCurrency, validateDateRange } from '../../utils/validators';
import { BOOKING_STATUS, PAYMENT_MODE } from '../../utils/constants';

const MyBookings = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    startDate: '',
    endDate: ''
  });
  const [paymentMode, setPaymentMode] = useState('');
  const [vehicleToBook, setVehicleToBook] = useState(null);

  useEffect(() => {
    fetchBookings();
    
    // Check if redirected from vehicle search
    if (location.state?.vehicle) {
      setVehicleToBook(location.state.vehicle);
      setShowBookingModal(true);
    }
  }, [location]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/customer/bookings');
      setBookings(response.data.data);
    } catch (err) {
      setError('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleBookingFormChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateBooking = async () => {
    const validation = validateDateRange(bookingForm.startDate, bookingForm.endDate);
    if (!validation.valid) {
      setError(validation.message);
      return;
    }

    try {
      setLoading(true);
      const payload = {
        vehicleId: vehicleToBook.vehicleId,
        startDate: bookingForm.startDate,
        endDate: bookingForm.endDate
      };
      
      const response = await axiosInstance.post('/customer/bookings', payload);
      alert('Booking created successfully!');
      setShowBookingModal(false);
      setBookingForm({ startDate: '', endDate: '' });
      setVehicleToBook(null);
      fetchBookings();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      setLoading(true);
      await axiosInstance.put(`/customer/bookings/${bookingId}/cancel`);
      alert('Booking cancelled successfully');
      fetchBookings();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async (booking) => {
    // Check if booking already has a successful payment
    if (booking.paymentStatus === 'SUCCESS') {
      alert('Payment has already been completed for this booking.');
      return;
    }
    
    try {
      setLoading(true);
      // Check if payment already exists for this booking
      const response = await axiosInstance.get(`/customer/payments/booking/${booking.bookingId}`);
      
      if (response.data.data) {
        const existingPayment = response.data.data;
        
        if (existingPayment.paymentStatus === 'SUCCESS') {
          alert('Payment has already been completed for this booking.');
          fetchBookings(); // Refresh to update UI
          return;
        } else if (existingPayment.paymentStatus === 'PENDING') {
          alert('Payment is pending for this booking.');
          fetchBookings(); // Refresh to update UI
          return;
        } else {
          // Payment exists but failed - still show modal for retry
          setSelectedBooking(booking);
          setShowPaymentModal(true);
        }
      }
    } catch (err) {
      // If no payment found (404), proceed to show payment modal
      if (err.response?.status === 404 || err.response?.data?.message?.includes('No payment found')) {
        setSelectedBooking(booking);
        setShowPaymentModal(true);
      } else {
        setError(err.response?.data?.message || 'Failed to check payment status');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleProcessPayment = async () => {
    if (!paymentMode) {
      setError('Please select a payment mode');
      return;
    }

    try {
      setLoading(true);
      setError(''); // Clear any previous errors
      
      const payload = {
        bookingId: selectedBooking.bookingId,
        paymentMode: paymentMode
      };
      
      const response = await axiosInstance.post('/customer/payments', payload);
      
      if (response.data.data.paymentStatus === 'SUCCESS') {
        alert('Payment successful!');
        setShowPaymentModal(false);
        setPaymentMode('');
        setSelectedBooking(null);
        fetchBookings();
      } else {
        alert('Payment failed. Please try again.');
        setShowPaymentModal(false);
        setPaymentMode('');
        setSelectedBooking(null);
        fetchBookings();
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Payment processing failed';
      
      // If payment already exists, refresh bookings to get updated status
      if (errorMessage.includes('already exists')) {
        alert('A payment already exists for this booking. Refreshing booking status...');
        setShowPaymentModal(false);
        setPaymentMode('');
        setSelectedBooking(null);
        fetchBookings();
      } else {
        setError(errorMessage);
      }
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

  if (loading && bookings.length === 0) return <Loader message="Loading bookings..." />;

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">My Bookings</h2>
        <Button variant="primary" onClick={() => navigate('/customer/search')}>
          Book New Vehicle
        </Button>
      </div>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}

      {bookings.length === 0 && !loading && (
        <Alert variant="info">
          You don't have any bookings yet. Start by searching for vehicles!
        </Alert>
      )}

      <Row className="g-4">
        {bookings.map(booking => (
          <Col key={booking.bookingId} md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h5 className="card-title mb-0">{booking.vehicleModel}</h5>
                  {getBookingStatusBadge(booking.bookingStatus)}
                </div>

                <div className="mb-3">
                  <div className="mb-2">
                    <small className="text-muted">Booking ID:</small>
                    <div className="fw-bold">#{booking.bookingId}</div>
                  </div>
                  <div className="mb-2">
                    <small className="text-muted">Duration:</small>
                    <div>{formatDate(booking.startDate)} - {formatDate(booking.endDate)}</div>
                  </div>
                  <div className="mb-2">
                    <small className="text-muted">Total Amount:</small>
                    <div className="fw-bold text-primary">{formatCurrency(booking.totalAmount)}</div>
                  </div>
                  <div>
                    <small className="text-muted">Vehicle Type:</small>
                    <div><Badge bg="info">{booking.vehicleType}</Badge></div>
                  </div>
                </div>

                <div className="d-grid gap-2">
                  {/* Show "Payment Completed" badge only when payment is successful */}
                  {booking.bookingStatus === 'BOOKED' && booking.paymentStatus === 'SUCCESS' && (
                    <Badge bg="success" className="py-2">Payment Completed</Badge>
                  )}
                  
                  {/* Show payment status badge for pending payments */}
                  {booking.bookingStatus === 'BOOKED' && booking.paymentStatus === 'PENDING' && (
                    <Badge bg="warning" className="py-2">Payment Pending</Badge>
                  )}
                  
                  {/* Show "Make Payment" button only when there's no payment status */}
                  {booking.bookingStatus === 'BOOKED' && !booking.paymentStatus && (
                    <Button variant="success" size="sm" onClick={() => handlePayment(booking)}>
                      Make Payment
                    </Button>
                  )}
                  
                  {/* Show "Retry Payment" button only when payment failed */}
                  {booking.bookingStatus === 'BOOKED' && 
                   booking.paymentStatus && 
                   booking.paymentStatus !== 'SUCCESS' && 
                   booking.paymentStatus !== 'PENDING' && (
                    <Button variant="warning" size="sm" onClick={() => handlePayment(booking)}>
                      Retry Payment
                    </Button>
                  )}
                  
                  {/* Show cancel button only for booked status, payment not successful, and future bookings */}
                  {booking.bookingStatus === 'BOOKED' && 
                   booking.paymentStatus !== 'SUCCESS' && 
                   new Date(booking.startDate) > new Date() && (
                    <Button 
                      variant="outline-danger" 
                      size="sm" 
                      onClick={() => handleCancelBooking(booking.bookingId)}
                    >
                      Cancel Booking
                    </Button>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Booking Modal */}
      <Modal show={showBookingModal} onHide={() => {
        setShowBookingModal(false);
        setVehicleToBook(null);
        navigate('/customer/bookings', { replace: true, state: {} });
      }}>
        <Modal.Header closeButton>
          <Modal.Title>Book Vehicle</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {vehicleToBook && (
            <>
              <h5 className="mb-3">{vehicleToBook.model}</h5>
              <p><strong>Type:</strong> {vehicleToBook.type}</p>
              <p><strong>Price per day:</strong> {formatCurrency(vehicleToBook.pricePerDay)}</p>
              
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Start Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="startDate"
                    value={bookingForm.startDate}
                    onChange={handleBookingFormChange}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>End Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="endDate"
                    value={bookingForm.endDate}
                    onChange={handleBookingFormChange}
                    min={bookingForm.startDate || new Date().toISOString().split('T')[0]}
                  />
                </Form.Group>
              </Form>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowBookingModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleCreateBooking} disabled={loading}>
            {loading ? 'Booking...' : 'Confirm Booking'}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Payment Modal */}
      <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Make Payment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedBooking && (
            <>
              <p><strong>Booking ID:</strong> #{selectedBooking.bookingId}</p>
              <p><strong>Amount:</strong> {formatCurrency(selectedBooking.totalAmount)}</p>
              
              <Form.Group>
                <Form.Label>Payment Mode</Form.Label>
                <Form.Select 
                  value={paymentMode} 
                  onChange={(e) => setPaymentMode(e.target.value)}
                >
                  <option value="">Select payment mode...</option>
                  <option value="UPI">UPI</option>
                  <option value="CARD">Card</option>
                  <option value="NETBANKING">Net Banking</option>
                </Form.Select>
              </Form.Group>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPaymentModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleProcessPayment} disabled={loading}>
            {loading ? 'Processing...' : 'Pay Now'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default MyBookings;