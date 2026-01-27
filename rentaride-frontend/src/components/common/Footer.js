
// ==================== src/components/common/Footer.js ====================
import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <Container>
        <div className="row">
          <div className="col-md-6 text-center text-md-start">
            <h5 className="fw-bold">RentARide</h5>
            <p className="mb-0">Your trusted vehicle rental platform</p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <p className="mb-0">© 2026 RentARide. All rights reserved.</p>
            <p className="mb-0">
              <small>Developed for CDAC Academic Project</small>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
