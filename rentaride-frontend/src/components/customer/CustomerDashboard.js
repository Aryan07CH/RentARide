// ==================== src/components/customer/CustomerDashboard.js ====================
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { getUser } from '../../utils/auth';

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const user = getUser();

  return (
    <Container>
      <h2 className="mb-4 fw-bold">Welcome, {user?.name}!</h2>
      
      <Row className="g-4">
        <Col md={6} lg={3}>
          <Card className="h-100 border-0 shadow-sm hover-card">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-search" style={{ fontSize: '3rem', color: '#4A90E2' }}></i>
              </div>
              <h5 className="card-title">Search Vehicles</h5>
              <p className="text-muted small">Find vehicles by location and type</p>
              <Button 
                variant="primary" 
                onClick={() => navigate('/customer/search')}
                className="mt-2"
              >
                Search Now
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3}>
          <Card className="h-100 border-0 shadow-sm hover-card">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-calendar-check" style={{ fontSize: '3rem', color: '#28A745' }}></i>
              </div>
              <h5 className="card-title">My Bookings</h5>
              <p className="text-muted small">View and manage your bookings</p>
              <Button 
                variant="success" 
                onClick={() => navigate('/customer/bookings')}
                className="mt-2"
              >
                View Bookings
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3}>
          <Card className="h-100 border-0 shadow-sm hover-card">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-credit-card" style={{ fontSize: '3rem', color: '#FFC107' }}></i>
              </div>
              <h5 className="card-title">Payment History</h5>
              <p className="text-muted small">Track all your payments</p>
              <Button 
                variant="warning" 
                onClick={() => navigate('/customer/payments')}
                className="mt-2"
              >
                View Payments
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3}>
          <Card className="h-100 border-0 shadow-sm hover-card">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-info-circle" style={{ fontSize: '3rem', color: '#6C757D' }}></i>
              </div>
              <h5 className="card-title">How It Works</h5>
              <p className="text-muted small">Learn about our rental process</p>
              <Button 
                variant="secondary" 
                className="mt-2"
                disabled
              >
                Coming Soon
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <Card className="border-0 shadow-sm bg-primary text-white">
            <Card.Body className="p-4">
              <h4 className="mb-3">Quick Guide</h4>
              <Row>
                <Col md={3} className="mb-3">
                  <div className="d-flex align-items-start">
                    <span className="badge bg-white text-primary me-3" style={{ fontSize: '1.2rem' }}>1</span>
                    <div>
                      <h6 className="mb-1">Search</h6>
                      <small>Choose city and pickup point</small>
                    </div>
                  </div>
                </Col>
                <Col md={3} className="mb-3">
                  <div className="d-flex align-items-start">
                    <span className="badge bg-white text-primary me-3" style={{ fontSize: '1.2rem' }}>2</span>
                    <div>
                      <h6 className="mb-1">Select</h6>
                      <small>Pick your favorite vehicle</small>
                    </div>
                  </div>
                </Col>
                <Col md={3} className="mb-3">
                  <div className="d-flex align-items-start">
                    <span className="badge bg-white text-primary me-3" style={{ fontSize: '1.2rem' }}>3</span>
                    <div>
                      <h6 className="mb-1">Book</h6>
                      <small>Choose dates and confirm</small>
                    </div>
                  </div>
                </Col>
                <Col md={3} className="mb-3">
                  <div className="d-flex align-items-start">
                    <span className="badge bg-white text-primary me-3" style={{ fontSize: '1.2rem' }}>4</span>
                    <div>
                      <h6 className="mb-1">Pay & Ride</h6>
                      <small>Complete payment and enjoy</small>
                    </div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CustomerDashboard;
