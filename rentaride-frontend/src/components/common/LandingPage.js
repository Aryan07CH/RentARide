import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="bg-light py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="fw-bold mb-3">
                Rent Vehicles Easily with <span className="text-primary">RentARide</span>
              </h1>
              <p className="text-muted mb-4">
                RentARide is a secure and user-friendly vehicle rental platform
                where customers can book vehicles, vendors can manage listings,
                and admins can monitor the entire system efficiently.
              </p>
              <div className="d-flex gap-3">
                <Button as={Link} to="/login" variant="primary">
                  Login
                </Button>
                <Button as={Link} to="/register" variant="outline-primary">
                  Register
                </Button>
              </div>
            </Col>
            <Col md={6} className="text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
                alt="Vehicle Rental"
                className="img-fluid"
                style={{ maxHeight: "300px" }}
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-white">
        <Container>
          <h2 className="text-center fw-bold mb-4">Why Choose RentARide?</h2>
          <Row className="card-grid">
            <Card className="hover-card shadow-sm">
              <Card.Body>
                <h5 className="fw-bold">🚘 Wide Vehicle Selection</h5>
                <p className="text-muted">
                  Choose from bikes, cars, and premium vehicles listed by verified vendors.
                </p>
              </Card.Body>
            </Card>

            <Card className="hover-card shadow-sm">
              <Card.Body>
                <h5 className="fw-bold">📅 Easy Booking</h5>
                <p className="text-muted">
                  Simple booking process with transparent pricing and real-time availability.
                </p>
              </Card.Body>
            </Card>

            <Card className="hover-card shadow-sm">
              <Card.Body>
                <h5 className="fw-bold">💳 Secure Payments</h5>
                <p className="text-muted">
                  Safe and secure online payments with complete payment history.
                </p>
              </Card.Body>
            </Card>

            <Card className="hover-card shadow-sm">
              <Card.Body>
                <h5 className="fw-bold">🛠 Vendor & Admin Control</h5>
                <p className="text-muted">
                  Vendors manage vehicles easily, while admins monitor users and bookings.
                </p>
              </Card.Body>
            </Card>
          </Row>
        </Container>
      </section>

      {/* Call To Action */}
      <section className="py-5 bg-primary text-white text-center">
        <Container>
          <h2 className="fw-bold mb-3">Get Started with RentARide Today</h2>
          <p className="mb-4">
            Sign up now and experience hassle-free vehicle rentals.
          </p>
          <Button as={Link} to="/register" variant="light" size="lg">
            Create Account
          </Button>
        </Container>
      </section>
    </div>
  );
};

export default LandingPage;
