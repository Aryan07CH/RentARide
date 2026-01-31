import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <Container>
        <Row className="g-4">
          {/* Company Info */}
          <Col md={4} className="text-center text-md-start">
            <h5 className="fw-bold mb-3">RentARide</h5>
            <p className="mb-2 text-white-50">Your trusted vehicle rental platform</p>
            <p className="mb-0 text-white-50">
              <small>Developed for CDAC Academic Project</small>
            </p>
          </Col>

          {/* Contact Details */}
          <Col md={4} className="text-center">
            <h6 className="fw-bold mb-3">Contact Us</h6>
            <div className="text-white-50">
              <p className="mb-2">
                <i className="bi bi-envelope-fill me-2"></i>
                support@rentaride.com
              </p>
              <p className="mb-2">
                <i className="bi bi-telephone-fill me-2"></i>
                +91 1800-123-4567
              </p>
              <p className="mb-0">
                <i className="bi bi-geo-alt-fill me-2"></i>
                Mumbai, Maharashtra, India
              </p>
            </div>
          </Col>

          {/* Quick Links & Social */}
          <Col md={4} className="text-center text-md-end">
            <h6 className="fw-bold mb-3">Follow Us</h6>
            <div className="d-flex justify-content-center justify-content-md-end gap-3 mb-3">
              <a href="#" className="text-white-50 hover-primary" style={{ fontSize: '1.25rem' }}>
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-white-50 hover-primary" style={{ fontSize: '1.25rem' }}>
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="text-white-50 hover-primary" style={{ fontSize: '1.25rem' }}>
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-white-50 hover-primary" style={{ fontSize: '1.25rem' }}>
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
            <p className="mb-0 text-white-50">
              <small>© 2026 RentARide. All rights reserved.</small>
            </p>
          </Col>
        </Row>

        {/* Bottom Border */}
        <hr className="my-3 border-secondary opacity-25" />
        
        {/* Bottom Links */}
        <Row>
          <Col className="text-center">
            <small className="text-white-50">
              <a href="#" className="text-white-50 text-decoration-none hover-primary me-3">Privacy Policy</a>
              <a href="#" className="text-white-50 text-decoration-none hover-primary me-3">Terms of Service</a>
              <a href="#" className="text-white-50 text-decoration-none hover-primary">Help Center</a>
            </small>
          </Col>
        </Row>
      </Container>

      <style jsx>{`
        .hover-primary {
          transition: color 0.2s ease;
        }
        .hover-primary:hover {
          color: #0d6efd !important;
        }
      `}</style>
    </footer>
  );
};

export default Footer;